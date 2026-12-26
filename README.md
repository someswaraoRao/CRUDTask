# Railway Department Management System

A React-based employee management dashboard demonstrating **Create, Read, Update and Delete (CRUD)** operations with Material UI.

![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react) ![Material_UI](https://img.shields.io/badge/Material_UI-007FFF?style=flat-square&logo=mui&logoColor=white)

## Features

- Fetch sample user records from the JSONPlaceholder REST API.
- Add railway employee records with name, email, employee ID, department and years of service.
- Edit or delete records in the table.
- Search records by name, email address or employee ID.
- Validate required form fields.

## Implementation

The application uses React hooks for state management and API initialization. Material UI supplies form and display components. Employee IDs, departments and years of service for fetched records are generated as demonstration data.

Changes are maintained in component state during the current session; this project does not implement database persistence.

## Repository contents

- `App.js` — employee management form, filtering, CRUD logic and API fetch
- `Table.js` — employee table
- `App.css` — application styling
- `index.js` — React entry point

This repository contains React application source files, but does not currently include a package manifest. To run it, place the source files into a compatible React project and install `@mui/material`, `@emotion/react` and `@emotion/styled`.

---
Developed by [Someswara Rao Perabathula](https://github.com/someswaraoRao).
