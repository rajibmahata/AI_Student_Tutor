@description('Environment name suffix (dev, staging, prod)')
param environmentName string = 'dev'

@description('Location for all resources')
param location string = resourceGroup().location

@description('SQL admin password')
@secure()
param sqlAdminPassword string

var sqlServerName = 'sql-ai-tutor-${environmentName}'
var storageAccountName = 'staitutor${environmentName}'
var redisName = 'redis-ai-tutor-${environmentName}'
var aksName = 'aks-ai-tutor-${environmentName}'
var keyVaultName = 'kv-ai-tutor-${environmentName}'

// SQL Database — single database for all modules
resource sqlServer 'Microsoft.Sql/servers@2023-08-01-preview' = {
  name: sqlServerName
  location: location
  properties: {
    administratorLogin: 'sqladmin'
    administratorLoginPassword: sqlAdminPassword
  }
}

resource sqlDatabase 'Microsoft.Sql/servers/databases@2023-08-01-preview' = {
  parent: sqlServer
  name: 'AiStudentTutor'
  location: location
  sku: {
    name: environmentName == 'prod' ? 'S2' : 'Basic'
    tier: environmentName == 'prod' ? 'Standard' : 'Basic'
  }
  properties: {
    maxSizeBytes: environmentName == 'prod' ? 268435456000 : 21474836480
  }
}

// Blob Storage — for PDFs, videos, audio, uploads
resource storageAccount 'Microsoft.Storage/storageAccounts@2023-04-01' = {
  name: storageAccountName
  location: location
  sku: { name: 'Standard_LRS' }
  kind: 'StorageV2'
  properties: { accessTier: 'Hot' }
}

var containerNames = ['pdfs', 'videos', 'uploads', 'audio']
resource containers 'Microsoft.Storage/storageAccounts/blobServices/containers@2023-04-01' = [for name in containerNames: {
  parent: storageAccount::blobServices
  name: name
}]

// Redis Cache
resource redis 'Microsoft.Cache/redis@2024-03-01' = {
  name: redisName
  location: location
  properties: {
    sku: {
      name: environmentName == 'prod' ? 'Standard' : 'Basic'
      family: 'C'
      capacity: environmentName == 'prod' ? 1 : 0
    }
    enableNonSslPort: false
    minimumTlsVersion: '1.2'
  }
}

// Kubernetes Service (AKS)
resource aks 'Microsoft.ContainerService/managedClusters@2024-02-01' = {
  name: aksName
  location: location
  identity: { type: 'SystemAssigned' }
  properties: {
    dnsPrefix: aksName
    agentPoolProfiles: [
      {
        name: 'default'
        count: environmentName == 'prod' ? 3 : 1
        vmSize: environmentName == 'prod' ? 'Standard_D4s_v3' : 'Standard_B2s'
        osType: 'Linux'
        mode: 'System'
      }
    ]
  }
}

// Key Vault
resource keyVault 'Microsoft.KeyVault/vaults@2023-07-01' = {
  name: keyVaultName
  location: location
  properties: {
    tenantId: subscription().tenantId
    sku: { name: 'standard', family: 'A' }
  }
}

resource sqlConnectionString 'Microsoft.KeyVault/vaults/secrets@2023-07-01' = {
  parent: keyVault
  name: 'SqlConnectionString'
  properties: {
    value: 'Server=tcp:${sqlServerName}.database.windows.net,1433;Database=AiStudentTutor;User Id=sqladmin;Password=${sqlAdminPassword};Encrypt=true;'
  }
}

resource jwtSecret 'Microsoft.KeyVault/vaults/secrets@2023-07-01' = {
  parent: keyVault
  name: 'JwtSecretKey'
  properties: {
    value: 'Production-JWT-Secret-Key-Change-In-KeyVault!'
  }
}

// Application Insights
resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: 'appi-ai-tutor-${environmentName}'
  location: location
  kind: 'web'
  properties: { Application_Type: 'web' }
}

output sqlServerName string = sqlServer.name
output storageAccountName string = storageAccount.name
output aksClusterName string = aks.name
output keyVaultUri string = keyVault.properties.vaultUri
