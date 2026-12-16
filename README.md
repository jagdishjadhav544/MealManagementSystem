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


npm run dev
```


