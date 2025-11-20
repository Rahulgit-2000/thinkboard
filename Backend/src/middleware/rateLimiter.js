import rateLimit from "express-rate-limit";

const ratelimiter = rateLimit({
  windowMs: 15 * 1000, // 15 seconds
  max: 20, // 20 requests per 15 seconds per IP
  message: {
    success: false,
    message: "Too many requests, please slow down and try again shortly.",
  },
  standardHeaders: true,
  legacyHeaders: false,
});

export default ratelimiter;
