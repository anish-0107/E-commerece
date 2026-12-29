import redis from "../src/Redis";

export const getOrSetCache = async (
    key:string,
    fetchFunction: () => Promise<any>,
    ttl:number = 300
) => {

    // 1. Check Redis
    const cachedData = await redis.get(key);
    const cachedValue = cachedData ? (Buffer.isBuffer(cachedData) ? cachedData.toString() : cachedData) : null;

    if (cachedValue) {
        console.log("CACHE HIT:", key);

        return JSON.parse(cachedValue);
    }

    console.log("CACHE MISS:", key);

    // 2. Query database
    const data = await fetchFunction();

    // 3. Store in Redis
    await redis.set(
    key,
    JSON.stringify(data),
    {
        EX: ttl
    }
);

    // 4. Return data
    return data;
};