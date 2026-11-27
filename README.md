# Fitness Pro – Online Registration Website

Course project for **Web Data Analytics**, Department of Data Science, College of Computing, Umm Al-Qura University. May 2026. Team of 4.

**Live demo:** https://progect0001.pythonanywhere.com/

## Overview
Fitness Pro is a web platform where users can browse fitness challenges and register for the community through a dark-themed, responsive interface. Registrations are stored in an SQLite database through a Flask backend, and visitor activity is tracked with Google Analytics.

## Features
- Landing page with navigation to the challenges and registration pages
- Challenges list with filters by level (Beginner / Intermediate / Advanced) and type (Cardio / Strength / Flexibility)
- Registration form (name, email, password, age, gender, fitness level, goal) with client-side validation
- Success page after registration
- "My Challenge" page showing the selected challenge with its start and end dates
- Google Analytics integration (page views, scroll, engagement and form events)

## Tech stack
- **Front end:** HTML5, CSS (Grid, Flexbox), JavaScript
- **Back end:** Python, Flask, SQLite
- **Analytics:** Google Analytics (gtag)
- **Deployment:** PythonAnywhere

## Analytics results (testing period)
| Metric | Value |
|---|---|
| Visits | 106 |
| Page views | 176 |
| form_start / form_submit events | 36 / 38 |

## My contribution
I built the registration page (`register.html`) and implemented the JavaScript input validation on the registration form.

## Team
Team of 4 students. Responsibilities were split across the landing page, challenges page, registration page with validation, and Flask/SQLite backend with deployment and analytics. Styling and the report were shared by all members.

## Repository contents
- `app.py`: Flask routes and database insertion
- `database.py`: creates the SQLite `users` table
- `templates/`: HTML pages (index, challenges list, my challenge, register, success, admin)
- `static/`: CSS and JavaScript
- `Final_Project_Report_redacted.pdf`: full project report (personal data redacted)

## Notes
- The database file is not included, to protect registered users' data. It is created by running `database.py`.
- This code is as submitted for the course. The database path in `app.py` is specific to the PythonAnywhere deployment, and passwords are stored as entered (hashing and admin authentication are planned improvements).
