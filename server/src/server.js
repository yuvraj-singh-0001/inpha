import "dotenv/config";
import cors from "cors";
import express from "express";
import { connectDatabase } from "./db.js";
import { Enquiry } from "./models/Enquiry.js";

const app = express();
const port = Number(process.env.PORT) || 5000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:3000",
  })
);
app.use(express.json({ limit: "64kb" }));

app.get("/api/health", (_request, response) => {
  response.json({ ok: true, message: "API is running" });
});

app.post("/api/enquiries", async (request, response, next) => {
  try {
    const { name, email, phone, audience, service, message, sourcePage } =
      request.body || {};

    const cleanName = typeof name === "string" ? name.trim() : "";
    const cleanEmail = typeof email === "string" ? email.trim() : "";
    const cleanPhone = typeof phone === "string" ? phone.trim() : "";

    if (!cleanName || cleanName.length < 2) {
      return response.status(400).json({
        ok: false,
        message: "Please enter your full name.",
      });
    }

    if (!cleanEmail && !cleanPhone) {
      return response.status(400).json({
        ok: false,
        message: "Please provide a phone number or email address.",
      });
    }

    const enquiry = await Enquiry.create({
      name: cleanName,
      email: cleanEmail,
      phone: cleanPhone,
      audience:
        typeof audience === "string" && audience.trim()
          ? audience.trim()
          : "Business / Organization",
      service:
        typeof service === "string" && service.trim()
          ? service.trim()
          : "General Enquiry",
      message: typeof message === "string" ? message.trim() : "",
      sourcePage: typeof sourcePage === "string" ? sourcePage.trim() : "/",
    });

    return response.status(201).json({
      ok: true,
      id: enquiry._id.toString(),
      message: "Enquiry saved successfully.",
    });
  } catch (error) {
    return next(error);
  }
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ ok: false, message: "Internal server error" });
});

connectDatabase()
  .then(() => {
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  });
