# Movie Catalog Management System

A full-stack web app to manage movie records using Node.js, Express, and MongoDB.

## Prerequisites

- Node.js installed
- MongoDB running locally (default: mongodb://localhost:27017/movieapp) or MongoDB Atlas

## Installation

1. Navigate to the project directory:
   ```
   cd movie-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

## Running the App

1. Ensure MongoDB is running.

2. Start the server:
   ```
   npm start
   ```
   or
   ```
   node server.js
   ```

3. Open your browser and go to `http://localhost:3000` to access the frontend.

## API Endpoints

- `GET /api/movies` - Fetch all movies
- `POST /api/movies` - Add a new movie
- `GET /api/movies/:id` - Get a movie by ID
- `PUT /api/movies/:id` - Update a movie
- `DELETE /api/movies/:id` - Delete a movie

Test these endpoints using Postman or similar tools.

## Features

- Add new movies via the form
- View all movies on the page
- Delete movies
- Edit rating and duration inline (bonus feature)

## Notes

- If using MongoDB Atlas, update the `MONGODB_URI` in `server.js`.
- The app uses CORS for cross-origin requests.