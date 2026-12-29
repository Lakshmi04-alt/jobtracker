# Smart Job Application Tracker

A full-stack web application to manage and track job applications, interviews, and follow-ups.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Backend | Java 24, Spring Boot 3.3.5 |
| Security | Spring Security + JWT |
| Database | MySQL |
| ORM | Spring Data JPA / Hibernate |
| Frontend | React.js (Vite) |
| HTTP Client | Axios |
| Routing | React Router DOM |

---

## Features

- User registration and login with JWT authentication
- Add, view, edit, and delete job applications
- Track application status (Applied, Interview, Selected, Rejected, etc.)
- Schedule and manage interviews
- Set follow-up reminders and mark them as completed
- Dashboard with live statistics
- Each user sees only their own data

---

## Project Structure

```
jobtracker/
├── src/                        # Spring Boot backend
│   └── main/java/com/example/jobtracker/
│       ├── controller/         # REST API controllers
│       ├── service/            # Business logic
│       ├── repository/         # Database queries
│       ├── entity/             # JPA entities
│       ├── dto/                # Request/Response objects
│       ├── config/             # JWT + Security config
│       ├── enums/              # ApplicationStatus enum
│       └── exception/          # Global error handler
├── frontend/                   # React frontend
│   └── src/
│       ├── pages/              # Login, Register, Dashboard, etc.
│       ├── components/         # Navbar, PrivateRoute
│       ├── services/           # Axios API calls
│       └── context/            # Auth context
└── pom.xml
```

---

## Getting Started

### Prerequisites

- Java 21 or above
- MySQL running on port 3306
- Node.js 18 or above

### 1. Create the database

```sql
CREATE DATABASE jobtracker;
```

### 2. Run the backend

```bash
cd jobtracker
.\mvnw.cmd spring-boot:run
```

Backend runs on `http://localhost:8080`

### 3. Run the frontend

```bash
cd jobtracker/frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:5173`

---

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login user |
| POST | `/api/applications` | Add application |
| GET | `/api/applications` | Get all applications |
| PUT | `/api/applications/{id}` | Update application |
| DELETE | `/api/applications/{id}` | Delete application |
| PATCH | `/api/applications/{id}/status` | Update status |
| POST | `/api/interviews` | Schedule interview |
| POST | `/api/followups` | Add follow-up |
| PATCH | `/api/followups/{id}/complete` | Mark follow-up done |
| GET | `/api/dashboard` | Get statistics |

---

## Database Configuration

Edit `src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/jobtracker
spring.datasource.username=root
spring.datasource.password=your_password
```

---

## Author

**Lakshmi Chenna**  
Full Stack Developer (Java + React)
