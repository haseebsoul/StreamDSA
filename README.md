# Faasle Streaming

This project contains a Java Spring Boot backend and a React frontend for a data-structure-based streaming buffer demo.

## Run locally

### Backend

```bash
cd backend/streaming-backend
mvn spring-boot:run
```

The API will be available at http://localhost:8080/api/buffer.

### Frontend

```bash
cd frontend
npm start
```

The UI will use the backend through the React proxy at http://localhost:8080.

## Endpoints

- GET /api/buffer/health
- GET /api/buffer/status
- POST /api/buffer/produce
- POST /api/buffer/consume
- POST /api/buffer/reset
