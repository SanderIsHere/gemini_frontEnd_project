const { GoogleGenAI } = require("@google/genai");
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});
const GEMINI_MODEL = "gemini-2.5-flash";

class Controller {
  static async apiCHat(req, res) {
    const { conversation } = req.body; // ← ubah dari conv ke conversation
    try {
      if (!Array.isArray(conversation))
        throw new Error("Messages must be an array");

      const contents = conversation.map(({ role, content }) => ({
        // ← ubah dari text ke content
        role,
        parts: [{ text: content }], // ← map content ke text
      }));

      const response = await ai.models.generateContent({
        model: GEMINI_MODEL,
        contents,
      });

      res.status(200).json({ result: response.text });
    } catch (err) {
      console.error("API Error:", err); // ← tambahkan logging
      res.status(500).json({ error: err.message });
    }
  }
}
module.exports = Controller;
