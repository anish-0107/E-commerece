import { createClient } from "redis";

const redisClient= createClient({
    url:'redis://localhost:6379'
});     
redisClient.on('error', (err) => console.log('Redis Client Error', err));
redisClient.on('connect', () => {console.log('Redis client connected');});
redisClient.on('end', () => {console.log('Redis client disconnected');});


export default redisClient;