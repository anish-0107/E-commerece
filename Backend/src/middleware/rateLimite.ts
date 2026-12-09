import { rateLimit } from "express-rate-limit";

// this is like sliding winodow si it overcame problem of edge case for same request in first and senconf winodw within same time
export const globalLimiter = rateLimit({
    windowMs: 1 * 60 * 1000, // 1 minutes
    limit: 50,              
    standardHeaders: "draft-8",
    legacyHeaders: false,   

    message: {
        status: 429,
        error: "Too many requests, please try again later."
    }

});