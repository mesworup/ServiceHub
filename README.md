# ServiceHub — Home Service Booking Platform

ServiceHub is a full-stack web application that connects customers with service providers, making it easier to discover, book, and manage everyday home services.

The platform provides separate experiences for customers, service providers, and administrators, with role-based access and secure API authentication.

## Features

### Customer
- Browse available home services.
- View service providers and their availability.
- Book services by selecting an available time slot.
- View personal bookings.
- Cancel bookings when permitted.

### Service Provider
- Manage availability and time slots.
- View incoming customer bookings.
- Accept or reject booking requests.
- Mark accepted bookings as completed.
- Manage their service availability.

### Administrator
- View platform statistics and dashboard.
- Manage registered users.
- Create, edit, activate, and deactivate services.
- View and filter all bookings.
- Monitor booking statuses.

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | Next.js, React, JavaScript |
| Styling | Tailwind CSS |
| Backend | Python, Django |
| API | Django REST Framework |
| Authentication | JWT |
| Database | PostgreSQL |
| API Testing | Postman |
| Version Control | Git and GitHub |

## Project Structure

```text
ServiceHub/
│
├── backend/
│   ├── accounts/
│   ├── bookings/
│   ├── providers/
│   ├── reviews/
│   ├── services/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── public/
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ServiceHub
```

### 2. Backend Setup

Open a terminal:

```powershell
cd backend

python -m venv venv

.\venv\Scripts\activate

pip install -r requirements.txt
```

Configure your PostgreSQL database and Django environment settings.

Run database migrations:

```powershell
python manage.py makemigrations
python manage.py migrate
```

Start the Django development server:

```powershell
python manage.py runserver
```

Backend runs at:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open another terminal:

```powershell
cd frontend

npm install
```

Create a `.env.local` file inside the frontend folder:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Start the Next.js development server:

```powershell
npm run dev
```

Frontend runs at:

`http://localhost:3000`

## Authentication and User Roles

ServiceHub uses JWT authentication for protected API endpoints.

The platform supports three user roles:

- **Customer:** Browse and book services.
- **Provider:** Manage availability and bookings.
- **Admin:** Manage users, services, and platform bookings.

Access to protected functionality is controlled through role-based permissions.

## Booking Workflow

1. Customer browses available services.
2. Customer selects a service and provider.
3. Customer chooses an available time slot.
4. Customer submits a booking request.
5. Provider accepts or rejects the request.
6. Provider marks an accepted booking as completed.
7. Customer can track booking status through their dashboard.

The backend validates booking information and prevents conflicting active bookings for the same availability slot.

## API Overview

The backend exposes REST API endpoints for:

| Module | Purpose |
|---|---|
| Authentication | Registration and login |
| Services | Browse and manage services |
| Providers | Provider information and availability |
| Bookings | Create and manage bookings |
| Admin | Platform management and statistics |

API testing can be performed using Postman.

## Screenshots

Screenshots of the application will be added here.

### Homepage
<!-- Add homepage screenshot here -->

### Services
<!-- Add services screenshot here -->

### Customer Dashboard
<!-- Add customer dashboard screenshot here -->

### Provider Dashboard
<!-- Add provider dashboard screenshot here -->

### Admin Dashboard
<!-- Add admin dashboard screenshot here -->

## Future Improvements

- Online payment integration.
- Email and SMS booking notifications.
- Advanced service search and filtering.
- Customer reviews and ratings.
- Production deployment and monitoring.

## Learning Outcomes

This project demonstrates practical experience with:

- Full-stack web development.
- REST API development using Django REST Framework.
- React and Next.js application development.
- PostgreSQL database integration.
- JWT authentication and role-based authorization.
- CRUD operations and database relationships.
- API testing and Git-based version control.

---

**Developed as a Full-Stack Development Project**

**Project:** ServiceHub  
**Frontend:** Next.js and React  
**Backend:** Django REST Framework  
**Database:** PostgreSQL