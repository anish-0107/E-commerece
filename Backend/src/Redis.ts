import dotenv from "dotenv";
import path from "path";
import { createClient } from "redis";

dotenv.config({
    path: path.resolve(__dirname, "../.env"),
});

const redisUrl = process.env.REDIS_URL;
if (!redisUrl) {
    throw new Error("REDIS_URL is not configured");
}

const redisClient = createClient({
    url: redisUrl,
});
   
redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.on('connect', () => {console.log('Redis client connected');});
redisClient.on('end', () => {console.log('Redis client disconnected');});


export default redisClient;