# Turners AI Mock Interviewer - Frontend

## Overview

This is the frontend for the Turners AI Mock Interviewer application.
It allows staff members to practice job interviews for new roles using a
conversational AI interviewer powered by Google Gemini.

## Features

- Enter any job title to start a tailored interview session
- Clean conversational chat interface displaying both interviewer and user messages
- Submit responses by clicking the Submit button or pressing Enter
- Auto-scrolling conversation box to keep up with the latest messages
- Styled to match the Turners Cars brand

## File Structure

```
backend/
└── src/
    ├── server.js           # Express server and API routes
    ├── geminiService.js    # Gemini AI interview logic
    ├── package.json        # Backend dependencies
    └── package-lock.json

client/
├── index.html      # Main HTML structure and layout
├── style.css       # Turners branded styling
├── script.js       # Frontend logic and API communication
└── logo.png        # Turners Cars logo
```

## How It Works

1. The user enters a job title in the Job Title field and presses Enter
2. The AI Interviewer starts the session with "Tell me about yourself"
3. The user types their response and clicks Submit or presses Enter
4. The response is sent to the backend server which communicates with Google Gemini
5. The AI Interviewer responds with a follow up question based on the user's answer
6. This continues for at least 6 questions
7. At the end the AI provides feedback and suggestions for improvement

## How To Run

Make sure the backend server is running first, then simply open `index.html`
with Live Server in VS Code or open it directly in your browser.

The frontend connects to the backend at:

```
http://localhost:3000/api/interview
```

## Technologies Used

- HTML5
- CSS3
- JavaScript (Vanilla)
- Fetch API for backend communication

## Team

- **Hayley** - Frontend 
- **Lharyzza** - Backend / API Server
- **Justin** - Google Gemini AI Integration
