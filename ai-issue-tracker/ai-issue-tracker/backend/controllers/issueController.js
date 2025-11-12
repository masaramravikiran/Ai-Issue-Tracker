import Issue from "../models/Issue.js";
import OpenAI from "openai";

const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export const createIssue = async (req, res) => {
  try {
    const { title, description, priority } = req.body;
    // call OpenAI to get suggestion
    let suggestion = "";
    try {
      const completion = await client.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: "You are an AI assistant that suggests probable causes and fixes for software issues." },
          { role: "user", content: `Issue description: ${description}. Provide a short probable cause and a suggested fix.` }
        ],
        max_tokens: 300
      });
      suggestion = completion.choices?.[0]?.message?.content || "";
    } catch (aiErr) {
      console.warn("OpenAI request failed:", aiErr?.message || aiErr);
    }

    const issue = new Issue({
      title,
      description,
      priority,
      createdBy: req.user._id,
      aiSuggestion: suggestion
    });
    await issue.save();
    res.status(201).json(issue);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getIssues = async (req, res) => {
  try {
    const issues = await Issue.find().populate("createdBy", "name email").populate("assignedTo", "name email").sort({ createdAt: -1 });
    res.json(issues);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
