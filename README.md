## Data Entry App – Run Instructions

- Backend: Spring Boot (Java 17) with H2 (no setup required)
- Frontend: React (Create React App)

Run everything with one command:

Windows:
```bat
start-dev.bat
```

macOS/Linux:
```bash
chmod +x start-dev.sh
./start-dev.sh
```

Manual alternative (if needed):
- Backend: `gradlew.bat clean bootRun` (Windows) or `./gradlew clean bootRun` (macOS/Linux)
- Frontend: `cd frontend && npm install && npm start`

Open in your browser:
- Frontend: `http://localhost:3000`
- API: `http://localhost:8080/api/entries`
