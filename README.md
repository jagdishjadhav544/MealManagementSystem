# Meal Management System

A web app that helps company messes reduce food waste. Employees are opted in
for lunch by default and can opt out for a day. The mess manager sees the exact
headcount, manages the menu and tracks food waste.

## Features

**Employee**
- Register / Login (JWT authentication)
- Opt out / opt in for a date (up to 14 days ahead, until 6 PM the previous day)
- See own status for a date (Having lunch / Opted out)
- View the menu for a date

**Manager**
- Full CRUD on menus (add, edit, delete, list)
- Daily headcount (total employees minus opt-outs)
- Waste entry (prepared vs eaten) and waste report with waste %

**General**
- Role-based authorization (Employee, Manager)
- Server-side validation (cutoff time, date limit)
- Loading and empty states, responsive UI

## Tech Stack

- **Frontend:** React (Vite), React Router, Axios
- **Backend:** ASP.NET Core Web API, Entity Framework Core
- **Database:** SQL Server
- **Auth:** JWT, BCrypt password hashing

## Database Tables

`Users`, `Menus`, `MealOptions`, `WasteLogs`

## How to Run

**Backend**
1. Open the solution in Visual Studio
2. Set the JWT key in User Secrets: `{ "Jwt:Key": "your-32+-character-secret" }`
3. Update the connection string in `appsettings.json` if needed
4. Run `Update-Database` in Package Manager Console
5. Press F5 (API runs on https://localhost:7053)

**Frontend**
```bash
cd meal-ui
npm install
npm run dev
```
Open http://localhost:5173

