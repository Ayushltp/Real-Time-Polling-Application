import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

class PollController {
    async createPoll(req, res) {
        const { question, options } = req.body;
        const creatorId = req.user.id;

        try {
            const poll = await prisma.poll.create({
                data: {
                    question,
                    creatorId,
                    isPublished: false,
                    pollOptions: {
                        create: options.map(option => ({ text: option })),
                    },
                },
                include: {
                    pollOptions: true,
                },
            });
            res.status(201).json(poll);
        } catch (error) {
            res.status(500).json({ error: 'Failed to create poll' });
        }
    }

    async getPoll(req, res) {
        const { id } = req.params;

        try {
            const poll = await prisma.poll.findUnique({
                where: { id: Number(id) },
                include: {
                    pollOptions: {
                        include: {
                            votes: true,
                        },
                    },
                },
            });

            if (!poll) {
                return res.status(404).json({ error: 'Poll not found' });
            }

            res.status(200).json(poll);
        } catch (error) {
            res.status(500).json({ error: 'Failed to retrieve poll' });
        }
    }
}

export default new PollController();
