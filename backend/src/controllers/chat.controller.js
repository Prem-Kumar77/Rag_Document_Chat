import * as chatService from "../services/chat.service.js";

export async function askQuestion(req, res, next) {
  try {
    const { question } = req.body;
    const result = await chatService.answerQuestion(req.userId, question);
    res.json(result);
  } catch (err) {
    next(err);
  }
}
