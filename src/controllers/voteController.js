import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

class VoteController {
    async castVote(req, res) {
        const { userId, pollOptionId } = req.body;

        try {
            const existingVote = await prisma.vote.findUnique({
                where: {
                    userId_pollOptionId: {
                        userId,
                        pollOptionId,
                    },
                },
            });

            if (existingVote) {
                return res.status(400).json({ message: "User has already voted for this option." });
            }

            const vote = await prisma.vote.create({
                data: {
                    userId,
                    pollOptionId,
                },
            });

            return res.status(201).json(vote);
        } catch (error) {
            console.error(error);
            return res.status(500).json({ message: "An error occurred while casting the vote." });
        }
    }
}

export default new VoteController();
