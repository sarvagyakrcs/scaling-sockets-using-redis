import Redis from "ioredis"
import dotenv from 'dotenv';
dotenv.config();''
const REDIS_URL = process.env.REDIS_URL;
if (!REDIS_URL) throw new Error("REDIS_URL is not set");

const pub = new Redis(REDIS_URL);
const sub = new Redis(REDIS_URL);
console.log("Connected to Redis");

export { pub, sub };