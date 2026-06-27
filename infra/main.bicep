@description('Environment name suffix (dev, staging, prod)')
param environmentName string = 'dev'

@description('Location for all resources')
param location string = resourceGroup().location

@description('SQL admin password — only for dev/staging. Production uses Azure AD auth.')
@secure()
param sqlAdminPassword string = ''

// === AZURE SQL DATABASE ===
// Production: Uses Azure AD authentication (no password)
// Dev/Staging: Uses SQL authentication with admin password
var sqlServerName = 'sql-ai-tutor-${environmentName}'

resource sqlServer 'Microsoft.Sql/servers@2023-08-01-preview' = {
  name: sqlServerName
  location: location
  properties: {
    administratorLogin: environmentName != 'prod' ? 'sqladmin' : null
    administratorLoginPassword: environmentName != 'prod' ? sqlAdminPassword : null
    administrators: environmentName == 'prod' ? {
      administratorType: 'ActiveDirectory'
      login: 'sqladmin'
      sid: '00000000-0000-0000-0000-000000000000' // Replace with actual AAD group object ID
      tenantId: subscription().tenantId
    } : null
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
    maxSizeBytes: environmentName == 'prod' ? 268435456000 : 21474836480 // 250GB prod, 20GB dev
  }
}

// === BLOB STORAGE — PDFs, videos, audio, uploads ===
var storageAccountName = 'staitutor${environmentName}'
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

// === REDIS CACHE ===
var redisName = 'redis-ai-tutor-${environmentName}'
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

// === AKS (KUBERNETES) ===
var aksName = 'aks-ai-tutor-${environmentName}'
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

// === KEY VAULT — all secrets stored here ===
var keyVaultName = 'kv-ai-tutor-${environmentName}'
resource keyVault 'Microsoft.KeyVault/vaults@2023-07-01' = {
  name: keyVaultName
  location: location
  properties: {
    tenantId: subscription().tenantId
    sku: { name: 'standard', family: 'A' }
  }
}

// SQL Connection string (production: Azure AD auth, no password)
resource sqlConnectionString 'Microsoft.KeyVault/vaults/secrets@2023-07-01' = {
  parent: keyVault
  name: 'SqlConnectionString'
  properties: {
    value: environmentName == 'prod'
      ? 'Server=tcp:${sqlServerName}.database.windows.net,1433;Database=AiStudentTutor;Authentication=Active Directory Default;Encrypt=true'
      : 'Server=tcp:${sqlServerName}.database.windows.net,1433;Database=AiStudentTutor;User Id=sqladmin;Password=${sqlAdminPassword};Encrypt=true'
  }
}

resource redisConnectionString 'Microsoft.KeyVault/vaults/secrets@2023-07-01' = {
  parent: keyVault
  name: 'RedisConnectionString'
  properties: {
    value: '${redisName}.redis.cache.windows.net:6380,password=${redis.listKeys(redis.id, '2024-03-01').primaryKey},ssl=True,abortConnect=False'
  }
}

resource jwtSecret 'Microsoft.KeyVault/vaults/secrets@2023-07-01' = {
  parent: keyVault
  name: 'JwtSecretKey'
  properties: {
    value: 'Production-JWT-Secret-Must-Be-Changed-In-KeyVault!'
  }
}

// === APPLICATION INSIGHTS ===
resource appInsights 'Microsoft.Insights/components@2020-02-02' = {
  name: 'appi-ai-tutor-${environmentName}'
  location: location
  kind: 'web'
  properties: { Application_Type: 'web' }
}

// === OUTPUTS ===
output sqlServerName string = sqlServer.name
output storageAccountName string = storageAccount.name
output aksClusterName string = aks.name
output keyVaultUri string = keyVault.properties.vaultUri
