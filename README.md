# Mentora Mobile Assignment

## Tech Stack
- React Native + Expo
- TypeScript
- React Navigation (Native Stack)
- Axios / Fetch (optional, can be added for API)

## Project Overview
Mentora is a mobile-first platform that connects students, parents, and mentors through structured lessons and sessions.  
This project demonstrates:

- Role-based authentication
- Parent dashboard with student management
- Student dashboard with lessons
- Mentor dashboard with assigned students
- Lessons → Sessions → Session Detail flow
- Reusable components (Button, Input, Card)
- Loading and empty states
- Basic error handling

## Folder Structure

src
├── components # Reusable UI components
├── data # Mock data
├── navigation # App navigator
├── screens
│ ├── auth
│ ├── parent
│ ├── student
│ ├── mentor
│ └── lessons
└── types # TypeScript interfaces


## Setup Instructions

1. Clone the repository

```bash
git clone <your-repo-link>

npm install

npx expo start

Test Login Credentials

Parent
Email: suvasis@parent.com
Password: 1234

Student
Email: suvakanta@student.com
Password: 1234

Mentor
Email: suvendu@mentor.com
Password: 1234

Quick Login
User can login using the quick login features, click on the roles from the role button it will automatically filels the
inpues and user needs to be click on sign in only

Features Implemented

Login screen with role-based navigation

Parent dashboard + add student

Student dashboard with lessons

Mentor dashboard + student list

Lesson list → Lesson detail → Session detail

Reusable components: ActionButton, TextField, InfoCard

Loading / empty / error handling

Assumptions

Authentication is mocked (local JSON)

Lessons and sessions use static mock data

Focus on clean architecture, reusable components, and role-based flows

UI is simple and functional 

Login

Open the app → show login screen

Login as Parent / Student / Mentor

Parent Flow

Parent Dashboard

Show “My Students” list

Click + Add Student → Add a new student

Show updated student list

Navigate to Lessons → Lesson Detail → Session Detail

Student Flow

Login as Student

Show Lessons → Lesson Detail → Session Detail

Mentor Flow

Login as Mentor

Show “My Students” list

Click student → Lessons → Session → Session Detail