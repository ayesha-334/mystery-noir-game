import express from "express";
import { generateStory } from "../chains/storyChain.js";

const router = express.Router();

router.post("/", async (req, res) => {
    try {
        const { history, userChoice, turn } = req.body;

        const result = await generateStory(history, userChoice, turn);

        res.json(result);
    } catch (error) {
        console.error("Error generating story:", error);
        res.status(500).json({ error: "Failed to generate story" });
    }
});

export default router;