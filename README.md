# Real-Time Polling Application

## Overview
This is a real-time polling application built with Node.js, Express.js, PostgreSQL, Prisma ORM, and WebSockets (using Socket.io). The application allows users to create polls, vote on options, and receive real-time updates on poll results.

## Features
- User registration and authentication
- Create and manage polls
- Vote on poll options
- Real-time updates using WebSockets
- RESTful API for all operations

## Tech Stack
- **Node.js**: JavaScript runtime for building the server
- **Express.js**: Web framework for building RESTful APIs
- **PostgreSQL**: Relational database for storing data
- **Prisma**: ORM for database interactions
- **Socket.io**: Library for real-time web applications

## Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- PostgreSQL (version 12 or higher)
- npm (Node package manager)

### Installation
1. Clone the repository:
   ```
   git clone <repository-url>
   cd real-time-polling-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up the environment variables:
   - Create a `.env` file in the root directory and add your PostgreSQL connection string:
     ```
     DATABASE_URL="postgresql://USER:PASSWORD@HOST:PORT/DATABASE"
     ```

4. Run Prisma migrations to set up the database:
   ```
   npx prisma migrate dev --name init
   ```

### Running the Application
- To start the development server, run:
  ```
  npm run dev
  ```

### API Endpoints
- **User Endpoints**
  - `POST /users`: Create a new user
  - `GET /users`: List all users

- **Poll Endpoints**
  - `POST /polls`: Create a new poll with options
  - `GET /polls/:id`: Retrieve a poll with its options and votes

- **Vote Endpoints**
  - `POST /votes`: Cast a vote for a poll option

### WebSocket Events
- `join_poll`: Users can join a specific poll room.
- `poll_update`: Broadcast updated poll results to all clients in the poll room when a vote is cast.

## Best Practices
- Passwords are hashed using bcrypt for security.
- Error handling is implemented to return descriptive JSON responses.
- Code is modular and follows clean architecture principles.

## License
This project is licensed under the MIT License. See the LICENSE file for details.

## Acknowledgments
<<<<<<< HEAD
- Thanks to the contributors and the open-source community for their support and resources."# -Real-Time-Polling-Application" 
=======
- Thanks to the contributors and the open-source community for their support and resources.
>>>>>>> d41826518f69d2d2223fdc20b46a826cfd556082
