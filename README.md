# Turners AI Mock Interviewer

A full-stack mock interview application built to help staff practice interview responses for new roles through an AI-driven conversational experience.

The project combines a browser-based frontend with an Express backend and Google Gemini integration to simulate interview questions, collect user answers, and generate follow-up responses and feedback.

## Overview

This project was built as a team-based application focused on creating an interactive interview practice experience.

A user enters a job title, starts a mock interview session, and responds to AI-generated questions in a chat-style interface. The backend sends conversation data to Google Gemini, which returns follow-up interview questions and final feedback.

## Features

- Enter a job title to begin a tailored interview session
- Conversational chat interface for interview practice
- Send responses using the button or Enter key
- Auto-scrolling chat window for smoother interaction
- Express backend for API handling
- Google Gemini integration for AI-generated interview flow
- Role-based interview simulation
- Final feedback and improvement suggestions after the interview
- Turners Cars styled interface

## Tech Stack

### Frontend
- HTML5
- CSS3
- Vanilla JavaScript

### Backend
- Node.js
- Express

### AI Integration
- Google Gemini API

## Project Structure

~~~text
mission-3-turners-robots/
├── backend/
│   └── src/
│       ├── server.js
│       ├── geminiService.js
│       ├── package.json
│       └── package-lock.json
├── client/
│   ├── index.html
│   ├── style.css
│   ├── script.js
│   └── logo.png
├── README.md
└── image.png
~~~

## How It Works

1. The user enters a job title
2. The frontend starts a mock interview session
3. The AI begins with an opening interview question
4. The user submits responses through the chat interface
5. The frontend sends the response to the backend API
6. The backend communicates with Google Gemini
7. Gemini returns the next interview question or feedback
8. The interview continues for multiple rounds before concluding with feedback

## Application Flow

~~~text
User Input → Frontend Chat UI → Express Backend API → Google Gemini → Backend Response → Frontend Display
~~~

## Local Setup

### Backend

Install dependencies inside the backend folder:

~~~bash
npm install
~~~

Start the backend server:

~~~bash
node src/server.js
~~~

### Frontend

Open the `client/index.html` file in the browser, or use Live Server in VS Code.

The frontend connects to:

~~~text
http://localhost:3000/api/interview
~~~

## What This Project Demonstrates

This project demonstrates:

- frontend and backend integration
- API-based communication between client and server
- external AI service integration
- conversational UI workflow
- team collaboration on a shared software project
- practical use of JavaScript across the stack

## Team Contributions

- **Hayley** - Frontend
- **Lharyzza** - Backend / API server
- **Justin** - Google Gemini AI integration

## Learning Outcomes

Through this project, I strengthened my understanding of:

- structuring a small full-stack application
- connecting a frontend interface to backend routes
- handling AI-generated conversational responses
- designing an interactive user workflow
- contributing to a team-based software build

## Notes

This repository is a portfolio project showing practical experience with a full-stack JavaScript workflow, API communication, and AI-powered interaction design.
