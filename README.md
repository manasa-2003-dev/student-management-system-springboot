# Student Management System

A full-stack web application for managing student records, built using Angular, Spring Boot REST API, and PostgreSQL.

## Technologies Used

### Frontend
- Angular
- TypeScript
- HTML5 and CSS3
- Angular Forms
- HTTP Client

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Hibernate
- Maven
- REST API

### Database
- PostgreSQL

## Features

- Register new students
- View all students
- Update student details
- Delete student records
- Search students by name, email, or course
- Dashboard statistics:
  - Total students
  - Total courses
  - Average age
- Form validation
- Persistent database storage

## Project Structure

```text
student-management-system-spring-boot/
├── frontend/
│   └── Angular application
├── backend/
│   └── Spring Boot application
├── .gitignore
└── README.md
```

## Running the Application

### 1. Backend Setup

- Open the `backend` folder in Eclipse.
- Configure PostgreSQL in `application.properties`.
- Set the `DB_PASSWORD` environment variable.
- Run the Spring Boot application.

Backend URL: `http://localhost:8080`

### 2. Frontend Setup

Open a terminal inside the `frontend` folder and execute:

```bash
npm install
ng serve
```

Frontend URL: `http://localhost:4200`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/students` | Get all students |
| GET | `/api/students/{id}` | Get student by ID |
| POST | `/api/students` | Register student |
| PUT | `/api/students/{id}` | Update student |
| DELETE | `/api/students/{id}` | Delete student |

## Database

Database: `student_management`

Table: `student`

## Developer

Manasa Sirangi

## Project Status

Completed – Full-stack CRUD operations and database integration tested successfully.
