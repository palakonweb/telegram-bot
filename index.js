import express from "express";
import axios from "axios";

const app = express();
const PORT = 3000;


const BOT_TOKEN = process.env.BOT_TOKEN;
const CHAT_ID = process.env.CHAT_ID;

app.get("/send-message", async (req, res) => {
  const text = req.query.text || "Hello from Node.js!";

  try {
    const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
    const response = await axios.post(url, {
      chat_id: CHAT_ID,
      text: text,
    });

    if (response.data.ok) {
      res.json({ status: "Message sent successfully!" });
    } else {
      res.json({ status: "Failed to send", error: response.data });
    }
  } catch (error) {
    res.status(500).json({ status: "Error", error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
