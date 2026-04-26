# Task Manager React + Express

A simple task manager web application built with React, Vite, and Express.

## Features

- Add tasks
- Delete tasks
- Mark tasks as completed
- Uses an Express API for task persistence in memory

## Setup

1. Install dependencies:

```bash
npm install
```

2. Run the app in development mode:

```bash
npm run dev
```

3. Open the front-end at http://localhost:5173

## Production build

```bash
npm run build
npm run start
```

The Express server serves the React app in production when `NODE_ENV=production`.
