
# Students Table  Backend API

A backend REST API built using **NestJS**, **TypeScript**, and **TypeORM** to manage student records.
This project demonstrates a modular backend architecture with controllers, services, and entities.

---

## Features

* Create Student
* Get All Students
* Get Student by ID
* Update Student
* Delete Student
* PostgreSQL database integration using TypeORM
* Modular NestJS architecture

---

## Tech Stack

* **Node.js**
* **NestJS**
* **TypeScript**
* **PostgreSQL**

---


## Installation

1. Clone the repository

```bash
git clone https://github.com/your-username/students-backend.git
```

2. Navigate into the project

```bash
cd students-backend
```

3. Install dependencies

```bash
npm install
```

---

## Database Setup (PostgreSQL)

Create a PostgreSQL database.

Example:

```
Database Name: db_name
Username: username
Password: yourpassword
```

## ▶️ Running the Application

Start the development server:

```bash
npm run start:dev
```

Server will run at:

```
http://localhost:3000
```

---

##  API Endpoints

### Get All Students

```
GET /students
```

### Get Student by ID

```
GET /students/:id
```

### Create Student

```
POST /students
```

Body Example:

```json
{
  "name": "John Doe",
  "age": 20,
  "course": "Computer Science"
}
```

### Update Student

```
PUT /students/:id
```

### Delete Student

```
DELETE /students/:id
```

---

