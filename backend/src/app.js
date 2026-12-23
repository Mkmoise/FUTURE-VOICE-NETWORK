import { rateLimit } from "express-rate-limit";
import express from "express";
import cors from "cors";
import prisma from "./config/database.js";

const app = express();
app.set("trust proxy", 1);
const volunteerLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  limit: 5, // Limit each IP to 5 requests per windowMs
  standardHeaders: "draft-8", // Return rate limit info in the `RateLimit-*` headers
  legacyHeaders: false, // Disable the `X-RateLimit-*` headers
  message: {
    status: "ERROR",
    message: "Too many applications submitted. Please try again later.",
  },
});

app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "https://future-voice-network.vercel.app",
    ],
  })
);

app.use(express.json({ limit: "20kb" })); // Limit request body size to 20kb

app.get("/", (req, res) => {
  res.json({
    message: "Future Voice Network API is running.",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    status: "OK",
    service: "Future Voice Network API",
  });
});

// Test the database connection
app.get("/api/health/database", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;

    res.json({
      status: "OK",
      database: "Connected",
      service: "Future Voice Network API",
    });
  } catch (error) {
    console.error("Database connection failed:", error.message);

    res.status(500).json({
      status: "ERROR",
      database: "Disconnected",
      message: "Unable to connect to the database.",
    });
  }
});

// Submit a volunteer application
app.post("/api/volunteers", volunteerLimiter, async (req, res) => {
  try {
    const {
      fullName,
      email,
      phone,
      country,
      area,
      otherArea,
      availability,
      skills,
      motivation,
      consent,
    } = req.body ?? {};

    // Check required fields
    const requiredFields = {
      fullName,
      email,
      phone,
      country,
      area,
      availability,
      skills,
      motivation,
    };

    for (const [field, value] of Object.entries(requiredFields)) {
      if (typeof value !== "string" || !value.trim()) {
        return res.status(400).json({
          status: "ERROR",
          message: `${field} is required.`,
        });
      }
    }

    // Validate maximum field lengths
    const maxLengths = {
      fullName: 100,
      email: 254,
      phone: 30,
      country: 100,
      area: 100,
      availability: 50,
      skills: 1000,
      motivation: 2000,
    };

    for (const [field, maxLength] of Object.entries(maxLengths)) {
      if (requiredFields[field].trim().length > maxLength) {
        return res.status(400).json({
          status: "ERROR",
          message: `${field} must not exceed ${maxLength} characters.`,
        });
      }
    }

    // Validate otherArea when provided
    if (
      otherArea !== undefined &&
      otherArea !== null &&
      (typeof otherArea !== "string" || otherArea.trim().length > 100)
    ) {
      return res.status(400).json({
        status: "ERROR",
        message: "Other volunteering area must be a text value of no more than 100 characters.",
      });
    }

    // Validate email
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return res.status(400).json({
        status: "ERROR",
        message: "Please provide a valid email address.",
      });
    }

    // Validate consent
    if (consent !== true) {
      return res.status(400).json({
        status: "ERROR",
        message: "Your consent is required to submit the application.",
      });
    }

    // Validate application area
    const validAreas = [
      "Academic Support",
      "Mentorship",
      "Events and Activities",
      "Communication and Digital Support",
      "Other",
    ];

    if (!validAreas.includes(area.trim())) {
      return res.status(400).json({
        status: "ERROR",
        message: "Please select a valid volunteering area.",
      });
    }

    // Validate availability
    const validAvailability = [
      "Full-time",
      "Part-time",
      "Weekends",
      "Flexible",
    ];

    if (!validAvailability.includes(availability.trim())) {
      return res.status(400).json({
        status: "ERROR",
        message: "Please select a valid availability option.",
      });
    }

    if (area.trim() === "Other" &&
      (typeof otherArea !== "string" || !otherArea.trim())) {
      return res.status(400).json({
        status: "ERROR",
        message: "Please specify your volunteering area.",
      });
    }

    // Save application to PostgreSQL
    const application = await prisma.volunteerApplication.create({
      data: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        country: country.trim(),
        area: area.trim(),
        otherArea: area.trim() === "Other" ? otherArea.trim() : null,
        availability: availability.trim(),
        skills: skills.trim(),
        motivation: motivation.trim(),
        consent,
      },
    });

    return res.status(201).json({
      status: "SUCCESS",
      message: "Your volunteer application has been received.",
      applicationId: application.id,
    });
  } catch (error) {
    console.error("Volunteer application error:", error);

    return res.status(500).json({
      status: "ERROR",
      message: "Unable to submit your application. Please try again later.",
    });
  }
});

export default app;
