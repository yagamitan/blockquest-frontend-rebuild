# BlockQuest Frontend

BlockQuest is a project I am building to help beginners learn cryptocurrency one lesson at a time. This repository contains the React frontend. It connects to the BlockQuest backend for accounts, lessons, quiz answers, and saved progress.

## What works so far

- Register and log in.
- Browse lessons and read each lesson in sections.
- Answer lesson quizzes and view explanations.
- Save and view completed lesson progress when logged in.

## Run it on your computer

1. Install the packages:

   ```sh
   npm install
   ```

2. Copy `example.env` to `.env` and set `VITE_API` to the address of the backend, usually `http://localhost:3000`.

3. Start the backend in its own terminal, then start this frontend:

   ```sh
   npm run dev
   ```

Vite will show the local address to open in your browser, usually `http://localhost:5173`.
