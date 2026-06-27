# AI Student Tutor — Local Development Guide

## Architecture

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | React Native + Expo (TypeScript) | iOS, Android, Web |
| Backend | .NET 8 Modular Monolith | 8 modules, MediatR CQRS |
| Database | **Azure SQL Server** (single DB) | All data in one database |
| Auth | **Custom JWT** (login + registration) | No external identity provider |
| AI Services | Python FastAPI | 4 microservices (Azure OpenAI) |
| Cache | Redis | Dashboard, session, rate limiting |
| Storage | Azure Blob Storage | PDFs, videos, audio, uploads |

## Prerequisites

| Tool | Version | Purpose |
|------|---------|---------|
| .NET SDK | 8.0+ | Core API (Modular Monolith) |
| Python | 3.11+ | AI Microservices |
| Node.js | 20+ | React Native Frontend |
| Docker (optional) | 24+ | Containerized deployment |
| Azure Subscription | — | API keys for AI services |

## Quick Start (with Docker)

```bash
# Build and start all services
docker compose up --build

# Services available at:
#   API:          http://localhost:8080
#   AI Services:  http://localhost:8000
#   Web Frontend: http://localhost:80
```

If you don't have Docker, follow the manual steps below.

---

## 1. Running the .NET 8 API

```bash
# Navigate to project root
cd AI_Student_Tutor

# Restore and build
dotnet restore src/AiStudentTutor.sln
dotnet build src/AiStudentTutor.sln

# Run the API
0

# API available at http://localhost:5000
# Swagger UI at http://localhost:5000/swagger
```

### Required Configuration (`src/Api/appsettings.json`)

```json
{
  "Jwt": {
    "SecretKey": "your-secret-key-minimum-32-characters-long",
    "Issuer": "ai-student-tutor",
    "Audience": "ai-student-tutor-app"
  },
  "ConnectionStrings": {
    "Default": "Server=localhost;Database=AiStudentTutor;...",
    "Redis": "localhost:6379"
  }
}
```

### Test Login (curl)

```bash
# Register a new user
curl -X POST http://localhost:5000/api/v1/identity/register \
  -H "Content-Type: application/json" \
  -d '{"email":"student@test.com","name":"Test Student","password":"test123","role":"Student"}'

# Login to get JWT token
curl -X POST http://localhost:5000/api/v1/identity/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student@test.com","password":"test123"}'

# Use the token for authenticated endpoints
curl http://localhost:5000/api/v1/identity/users/123 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

### Database — Azure SQL Server Only

All data (users, content, assessments, chat history, analytics, notifications) is stored in a **single Azure SQL Database**. No Cosmos DB or other document databases are used. This simplifies:
- Development (one connection string)
- DevOps (one database to backup, migrate, monitor)
- Cost (no Cosmos RU/s charges)

---

## 2. Running Python AI Services

```bash
cd ai-services

# Install dependencies
pip install -r requirements.txt

# Start Content Pipeline (port 8001)
cd content-pipeline
uvicorn api.main:app --host 0.0.0.0 --port 8001 --reload

# Start Assessment AI (port 8002)
cd ../assessment-ai
uvicorn api.main:app --host 0.0.0.0 --port 8002 --reload

# Start Voice Tutor (port 8003)
cd ../tutor-agent
uvicorn api.main:app --host 0.0.0.0 --port 8003 --reload

# Start Video Service (port 8004)
cd ../video-service
uvicorn api.main:app --host 0.0.0.0 --port 8004 --reload
```

### Required Environment Variables

```bash
export AZURE_OPENAI_ENDPOINT="https://YOUR_RESOURCE.openai.azure.com/"
export AZURE_OPENAI_KEY="YOUR_KEY"
export AZURE_SPEECH_KEY="YOUR_KEY"
export AZURE_SPEECH_REGION="centralindia"
export AZURE_DOC_INTELLIGENCE_ENDPOINT="https://YOUR_RESOURCE.cognitiveservices.azure.com/"
export AZURE_DOC_INTELLIGENCE_KEY="YOUR_KEY"
```

Services return sample/placeholder data when Azure keys are not configured — useful for UI development.

---

## 3. Running React Native Frontend

```bash
cd app

# Install dependencies (use --legacy-peer-deps if needed)
npm install --legacy-peer-deps

# Start Expo development server
npx expo start

# Press 'i' for iOS simulator
# Press 'a' for Android emulator
# Press 'w' for web browser
```

### API URL Configuration

Create `app/.env`:

```
EXPO_PUBLIC_API_URL=http://localhost:5000
```

The frontend connects to the .NET API at this URL.

---

## 4. Project Structure

```
AI_Student_Tutor/
├── src/                          # .NET 8 Modular Monolith
│   ├── Api/                      # ASP.NET Core host (Program.cs)
│   ├── Shared/
│   │   ├── Kernel/               # BaseEntity, Result<T>, Error
│   │   └── Contracts/            # Shared DTOs
│   ├── Modules/
│   │   ├── Identity/             # Auth, roles, Azure AD B2C
│   │   ├── Students/             # Student profiles, registration
│   │   ├── Tutors/               # Tutor registration, verification
│   │   ├── Content/              # PDF upload, validation, versioning
│   │   ├── Assessment/           # Tests, scoring, attempts
│   │   ├── Analytics/            # Time, interests, retention
│   │   ├── Notifications/        # Approval queues, SignalR
│   │   └── Reporting/            # Cross-role reports
│   └── Infrastructure/
│       ├── Security/             # Exception handler, rate limiting, headers
│       ├── Health/               # Health check endpoints
│       ├── Monitoring/           # Polly retry/circuit breaker
│       └── RealTime/             # SignalR NotificationHub
├── ai-services/                  # Python FastAPI Microservices
│   ├── content-pipeline/         # PDF extraction, embeddings, lessons
│   ├── assessment-ai/            # MCQ generator, OCR grading
│   ├── tutor-agent/              # LangGraph voice tutor
│   └── video-service/            # Script → narration → render
├── app/                          # React Native + Expo
│   └── modules/
│       ├── auth/                 # Login, registration screens
│       ├── shared/               # Components, navigation, store
│       ├── student/              # Dashboard, journey, assessments
│       ├── tutor/                # Dashboard, content review
│       ├── principal/            # Dashboard, notifications
│       ├── super-admin/          # Dashboard, user management
│       ├── analytics/            # Analytics dashboards
│       └── notifications/        # Notification center
├── Dockerfile.api                # .NET API Docker image
├── Dockerfile.ai                 # Python AI services Docker image
├── Dockerfile.web                # React Native Web Docker image
├── docker-compose.yml            # Local Docker orchestration
├── nginx.conf                    # Web reverse proxy config
├── infra/                        # Azure Bicep templates
│   ├── main.bicep                # Dev environment
│   └── grafana-dashboard.json    # Production monitoring
├── test/load/                    # k6 load test script
└── scripts/seed-data.sql         # Pilot seed data
```

---

## 5. Running All Services Together

```bash
# Terminal 1: .NET API
cd src/Api && dotnet run

# Terminal 2: AI Content Pipeline
cd ai-services/content-pipeline && uvicorn api.main:app --port 8001 --reload

# Terminal 3: AI Assessment
cd ai-services/assessment-ai && uvicorn api.main:app --port 8002 --reload

# Terminal 4: AI Voice Tutor
cd ai-services/tutor-agent && uvicorn api.main:app --port 8003 --reload

# Terminal 5: AI Video Service
cd ai-services/video-service && uvicorn api.main:app --port 8004 --reload

# Terminal 6: React Native
cd app && npx expo start
```

## 6. Verify Services

| Service | URL | Expected Response |
|---------|-----|-------------------|
| .NET API | `http://localhost:5000/` | `{"service":"AI Student Tutor API","version":"v1","status":"running"}` |
| API Health | `http://localhost:5000/health` | `{"status":"Healthy",...}` |
| API Swagger | `http://localhost:5000/swagger` | Swagger UI |
| Content Pipeline | `http://localhost:8001/health` | `{"service":"content-pipeline","status":"healthy"}` |
| Assessment AI | `http://localhost:8002/health` | `{"service":"assessment-ai","status":"healthy"}` |
| Voice Tutor | `http://localhost:8003/health` | `{"service":"voice-tutor","status":"healthy"}` |
| Video Service | `http://localhost:8004/health` | `{"service":"video-service","status":"healthy"}` |

---

## 7. Running Tests

```bash
# .NET tests
dotnet test src/AiStudentTutor.sln

# Python tests
cd ai-services && pytest

# React Native tests
cd app && npm test
```

## 8. Load Testing

```bash
# Requires k6 installed: https://k6.io/docs/get-started/installation/
k6 run test/load/k6-load-test.js -e BASE_URL=http://localhost:5000
```

---

## 9. AI Services Configuration

The AI microservices require Azure OpenAI, Speech, and Document Intelligence credentials. Without these, services return placeholder/sample data — sufficient for UI development.

```bash
export AZURE_OPENAI_ENDPOINT="https://YOUR_RESOURCE.openai.azure.com/"
export AZURE_OPENAI_KEY="YOUR_KEY"
export AZURE_SPEECH_KEY="YOUR_KEY"
export AZURE_SPEECH_REGION="centralindia"
export AZURE_DOC_INTELLIGENCE_ENDPOINT="https://YOUR_RESOURCE.cognitiveservices.azure.com/"
export AZURE_DOC_INTELLIGENCE_KEY="YOUR_KEY"
```

### AI Services Architecture

| Service | Port | AI Models Used | Purpose |
|---------|------|---------------|---------|
| Content Pipeline | 8001 | GPT-4o, text-embedding-3-small, Doc Intelligence | PDF → chunks → embeddings → lesson |
| Assessment AI | 8002 | GPT-4o, GPT-4o Vision | MCQ/fill-blank/match generation, OCR grading |
| Voice Tutor | 8003 | GPT-4o, LangGraph, Azure Speech STT/TTS | Conversational tutoring with voice |
| Video Service | 8004 | TTS neural voices, video rendering | Script → narration → MP4 video |

All AI services are located in `ai-services/`:
```
ai-services/
├── content-pipeline/      # PDF extraction, embeddings, lesson generation
│   ├── api/main.py        # FastAPI endpoints
│   ├── core/              # PdfExtractor, EmbeddingService, LessonGenerator
│   └── models/schemas.py  # Pydantic models
├── assessment-ai/         # MCQ generator, OCR grading
│   ├── api/main.py
│   ├── core/generator.py  # AssessmentGenerator, AutoGrader
│   ├── ocr/               # HandwritingOCR, DiagramAnalyzer, SubjectiveGrader
│   └── models/schemas.py
├── tutor-agent/           # LangGraph voice tutor
│   ├── api/main.py        # WebSocket + REST endpoints
│   ├── agent/             # TutorAgent, VoiceInterface, SpeechService
│   └── models/schemas.py  # ConversationContext, TutorResponse
└── video-service/         # Video generation pipeline
    ├── api/main.py
    ├── core/              # ScriptGenerator, NarrationGenerator, VideoRenderer
    └── core/schemas.py
```

## 10. Common Issues

### "401 Unauthorized on protected endpoints"
Make sure you're sending a valid JWT token in the Authorization header:
```bash
curl -H "Authorization: Bearer YOUR_JWT_TOKEN" http://localhost:5000/api/v1/identity/users/123
```
Get a token via the login endpoint (see Section 1 Test Login).

### "npm install fails with peer dependency conflicts"
React Navigation and Expo have version mismatches on newer Node.js. Use:
```bash
npm install --legacy-peer-deps
```

### "Docker daemon not running"
Docker Desktop must be running with WSL integration enabled. Check:
```bash
docker ps  # Should list containers, not hang
```
If Docker is unavailable, use the manual steps in sections 1-3.

### "libicu not found" (Linux)
Install the ICU library:
```bash
# Ubuntu/Debian
sudo apt install libicu-dev

# Or use invariant globalization
export DOTNET_SYSTEM_GLOBALIZATION_INVARIANT=1
```

---

## 10. Environment Variables Reference

| Variable | Service | Required | Description |
|----------|---------|----------|-------------|
| `ASPNETCORE_ENVIRONMENT` | .NET API | Yes | `Development`, `Staging`, `Production` |
| `AzureAdB2C__Instance` | .NET API | Production | B2C tenant URL |
| `AzureAdB2C__ClientId` | .NET API | Production | B2C application ID |
| `ConnectionStrings__Default` | .NET API | Production | SQL Server connection string |
| `ConnectionStrings__Redis` | .NET API | Production | Redis connection string |
| `AZURE_OPENAI_ENDPOINT` | AI Services | Production | Azure OpenAI endpoint |
| `AZURE_OPENAI_KEY` | AI Services | Production | Azure OpenAI API key |
| `AZURE_SPEECH_KEY` | AI Services | Production | Azure Speech key |
| `AZURE_SPEECH_REGION` | AI Services | Production | Azure region (e.g. centralindia) |
| `EXPO_PUBLIC_API_URL` | Frontend | Yes | API base URL |

---

## 11. Production Deployment

See `.github/workflows/` for CI/CD pipelines:
- `ci.yml` — Build, test, and Docker image build
- `deploy-staging.yml` — Deploy to staging AKS
- `deploy-prod.yml` — Promote and deploy to production AKS

Infrastructure as code: `infra/main.bicep`

Launch checklist: `.opencode/state/launch-checklist.md`
