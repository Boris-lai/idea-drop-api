import dotenv from "dotenv";
dotenv.config();

// Convert secret into Uint8Array (把 JWT_SECRET 用成符合簽署 JWT 所需要的格式)
export const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);
