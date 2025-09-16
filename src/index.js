const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const userRoutes = require('./routes/users.js');
const pollRoutes = require('./routes/polls.js');
const voteRoutes = require('./routes/votes.js');
const errorHandler = require('./middleware/errorhandler.js');
const { PrismaClient } = require('@prisma/client');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = new Server(server);
const prisma = new PrismaClient();

app.use(express.json());

app.use('/api/users', userRoutes);
app.use('/api/polls', pollRoutes);
app.use('/api/votes', voteRoutes);

app.use(errorHandler);

io.on('connection', (socket) => {
    console.log('A user connected');

    socket.on('join_poll', (pollId) => {
        socket.join(pollId);
        console.log(`User joined poll: ${pollId}`);
    });

    socket.on('disconnect', () => {
        console.log('User disconnected');
    });
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
