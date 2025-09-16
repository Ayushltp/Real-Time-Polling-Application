import { PrismaClient } from '@prisma/client';
import bcryptUtils from '../utils/bcryptUtils.js';

const prisma = new PrismaClient();

class UserController {
    async createUser(req, res) {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ error: 'Name, email, and password are required.' });
        }

        try {
            const hashedPassword = await bcryptUtils.hashPassword(password);
            const user = await prisma.user.create({
                data: {
                    name,
                    email,
                    passwordHash: hashedPassword,
                },
            });
            res.status(201).json({ id: user.id, name: user.name, email: user.email });
        } catch (error) {
            res.status(500).json({ error: 'Error creating user.' });
        }
    }

    async listUsers(req, res) {
        try {
            const users = await prisma.user.findMany({
                select: {
                    id: true,
                    name: true,
                    email: true,
                },
            });
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ error: 'Error retrieving users.' });
        }
    }
}

export default new UserController();
