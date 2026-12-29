# ServiceHub | Home Service Booking Platform

A full-stack home service booking platform built with **Django REST Framework, Next.js, React, and PostgreSQL**. ServiceHub connects customers with service providers through a convenient platform for discovering services, managing availability, and handling bookings.

---

## Overview

ServiceHub is designed to simplify the process of finding and booking everyday home services. It provides dedicated dashboards and functionality for three types of users: customers, service providers, and administrators.

The application features RESTful APIs, JWT-based authentication, role-based access control, and a responsive frontend interface.

## Key Features

### Customer Portal
- Browse and explore available home services.
- View service providers and their available time slots.
- Book services based on provider availability.
- View booking history and current booking status.
- Cancel bookings when permitted.

### Service Provider Portal
- Manage service availability and time slots.
- View incoming customer booking requests.
- Accept or reject booking requests.
- Mark accepted bookings as completed.
- Monitor booking activity through a dedicated dashboard.

### Admin Portal
- View platform statistics and booking summaries.
- Manage registered users.
- Create, update, activate, and deactivate services.
- View and filter platform-wide bookings.
- Monitor booking statuses and platform activity.

## Technology Stack

| Category | Technology |
|---|---|
| Frontend Framework | Next.js |
| UI Library | React |
| Programming Language | JavaScript |
| Styling | Tailwind CSS |
| Backend Framework | Django |
| REST API | Django REST Framework |
| Authentication | JSON Web Tokens (JWT) |
| Database | PostgreSQL |
| API Testing | Postman |
| Version Control | Git & GitHub |

## Application Screenshots

### 1. Homepage
![ServiceHub Homepage](frontend/public/screenshots/homepage.png)

### 2. Services Listing
![Services Listing](frontend/public/screenshots/services.png)

### 3. Customer Booking
![Customer Booking](frontend/public/screenshots/customer-booking.png)

### 4. Customer Dashboard
![Customer Dashboard](frontend/public/screenshots/customer-dashboard.png)

### 5. Provider Dashboard
![Provider Dashboard](frontend/public/screenshots/provider-dashboard.png)

### 6. Provider Availability Management
![Provider Availability](frontend/public/screenshots/provider-availability.png)

### 7. Admin Dashboard
![Admin Dashboard](frontend/public/screenshots/admin-dashboard.png)

### 8. Admin User Management
![Admin Users](frontend/public/screenshots/admin-users.png)

### 9. Admin Service Management
![Admin Services](frontend/public/screenshots/admin-services.png)

### 10. Admin Booking Management
![Admin Bookings](frontend/public/screenshots/admin-bookings.png)

---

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
│   ├── config/
│   ├── manage.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   │   └── screenshots/
│   ├── src/
│   │   ├── app/
│   │   ├── components/
│   │   └── lib/
│   ├── package.json
│   └── package-lock.json
│
├── .gitignore
└── README.md
```

## Getting Started

Follow the instructions below to run ServiceHub locally.

### Prerequisites

Make sure you have the following installed:

- Python
- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mesworup/ServiceHub
cd ServiceHub
```

### 2. Backend Setup

Navigate to the backend directory:

```powershell
cd backend
```

Create and activate a virtual environment:

```powershell
python -m venv venv
.\venv\Scripts\activate
```

Install backend dependencies:

```powershell
pip install -r requirements.txt
```

Configure your PostgreSQL database and Django environment settings according to your local setup.

Apply database migrations:

```powershell
python manage.py migrate
```

Start the Django development server:

```powershell
python manage.py runserver
```

Backend server:

`http://127.0.0.1:8000/`

### 3. Frontend Setup

Open a separate terminal and navigate to the frontend directory from the project root:

```powershell
cd frontend
```

Install dependencies:

```powershell
npm install
```

Create a `.env.local` file inside the frontend directory:

```env
NEXT_PUBLIC_API_URL=http://127.0.0.1:8000/api
```

Start the Next.js development server:

```powershell
npm run dev
```

Frontend application:

`http://localhost:3000`

---

## Core Application Workflow

1. Customers browse the available home services.
2. Customers select a service and an appropriate provider.
3. Available provider time slots are displayed.
4. Customers submit booking requests with their service address and additional notes.
5. Providers review incoming booking requests.
6. Providers accept or reject booking requests.
7. Accepted bookings can be marked as completed.
8. Customers can track their bookings through their dashboard.

The backend validates booking requests and prevents conflicting active bookings for the same availability slot.

## API Modules

The backend is organised into dedicated Django applications:

| Application | Responsibility |
|---|---|
| `accounts` | User registration, authentication, and roles |
| `services` | Service information and management |
| `providers` | Provider profiles and availability |
| `bookings` | Booking creation and lifecycle management |
| `reviews` | Review-related functionality |

The REST API supports customer, provider, and administrator operations, with protected endpoints using JWT authentication and role-based permissions.

API endpoints can be tested using Postman.

## Security and Validation

- JWT-based authentication for protected endpoints.
- Role-based access permissions.
- Server-side validation of booking requests.
- Provider and service relationship validation.
- Availability ownership validation.
- Prevention of conflicting active bookings.

## Future Enhancements

Potential improvements for future versions include:

- Online payment integration.
- Email and SMS booking notifications.
- Advanced service search and filtering.
- Customer reviews and rating features.
- Production deployment and application monitoring.

## Learning Outcomes

Developing ServiceHub provided practical experience in:

- Building a full-stack web application.
- Designing and developing RESTful APIs.
- Integrating Django REST Framework with PostgreSQL.
- Building frontend interfaces using React and Next.js.
- Implementing JWT authentication and role-based authorization.
- Managing database relationships and booking workflows.
- Performing API testing using Postman.
- Using Git and GitHub for project version control.

---

## Project Information

**Project Name:** ServiceHub  
**Project Type:** Full-Stack Web Application  
**Frontend:** Next.js, React, Tailwind CSS  
**Backend:** Python, Django REST Framework  
**Database:** PostgreSQL  
**Authentication:** JWT

**Developed as part of a Full-Stack Development Project.**