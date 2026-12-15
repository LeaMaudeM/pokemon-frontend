# Pokémon Frontend

*The frontend of a small Pokémon full-stack app. Backend: [pokemon-backend](https://github.com/LeaMaudeM/pokemon-backend)*

## Project Description

This is a React web app for building your own Pokémon collection. It's for Pokémon fans who want a simple place to keep track of their favourites, shown as cards with their name, type and picture.

With this app you can:

- **Enter your name** to get in: the app remembers you with a cookie, so you're greeted by name next time
- **Add** a Pokémon with its name, type and image
- **See all** your Pokémon as cards, or **look one up** by name
- **Update** a Pokémon
- **Switch the About page between English and French** with one button (your choice is remembered)
- Visit the **About** and **Contact** pages

When something goes wrong, the app shows a clear message instead of crashing: one page for user mistakes (like a Pokémon that doesn't exist), and another for server problems.

## Context

This was a solo project for my web programming course at John Abbott College (April–May 2026). I built it step by step through a series of course exercises, together with its [backend](https://github.com/LeaMaudeM/pokemon-backend), to make a complete full-stack app.

## Purpose

The goal was to learn how to build a real React frontend that talks to an API:

- Splitting the interface into small, reusable **components**
- Calling an API with **fetch** to add, read and update data
- Both **uncontrolled and controlled forms**
- **Routing** between pages, including a route with a parameter (`/about/:employee`)
- **Cookies** to remember the user's name and language
- **Error handling** with error pages, alerts and an **error boundary**

## How it's built

- **React + TypeScript**, built with **Vite**
- **React Router** for the pages
- **React-Bootstrap** for the layout, buttons and alerts
- **react-cookie** for the name and language cookies
- Data comes from the [Pokémon backend](https://github.com/LeaMaudeM/pokemon-backend) (Express + MongoDB)

## Running it locally

This repository is only the frontend, so it needs the [Pokémon backend](https://github.com/LeaMaudeM/pokemon-backend) running on `http://localhost:1339` to work.

With the backend running:

1. Clone this repository and run `npm install`
2. Start the app with `npm run dev`
3. Open the link shown in the terminal (usually `http://localhost:5173`)

## Repository structure

- `src/pages/`: Home (with the name form, or your collection once you're in), About, Contact and the error pages
- `src/components/`: the Pokémon cards, the forms, the language button, the header, the footer and the error boundary
- `src/layouts/`: the main layout shared by every page
