const express = require("express");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

app.get("/health", (req, res) => {
  res.json({
    status: "VoiceSeva is running"
  });
});

app.post("/api/chat", (req, res) => {
  const message = String(req.body.message || "")
    .toLowerCase()
    .trim();

  let reply = "";

  if (!message) {
    return res.status(400).json({
      reply: "Please enter or speak your question."
    });
  }

  if (
    message.includes("farmer") ||
    message.includes("రైతు") ||
    message.includes("వ్యవసాయ")
  ) {
    reply =
      "Farmers can explore government schemes through the official PM-KISAN and agriculture department websites. Please check eligibility and current rules on official portals.";
  } else if (
    message.includes("income") ||
    message.includes("certificate")
  ) {
    reply =
      "For an income certificate, contact your MeeSeva centre or check the official Andhra Pradesh government services portal for required documents and application steps.";
  } else if (
    message.includes("status") ||
    message.includes("application")
  ) {
    reply =
      "You can check application status using the official service portal and your application reference number. Do not share your OTP or private details here.";
  } else {
    reply =
      "Welcome to VoiceSeva! I can help with farmer schemes, income certificate guidance, and application status guidance. Please ask a question.";
  }

  res.json({ reply });
});

app.get("/", (req, res) => {
  res.send("VoiceSeva server is running. Frontend setup is next.");
});

app.listen(PORT, () => {
  console.log(`VoiceSeva running on port ${PORT}`);
});
