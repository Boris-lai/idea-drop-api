import { SignJWT } from "jose";
import { JWT_SECRET } from "./getJwtSecret.js";

/**
 * Generate a JWT.
 * @param {Object} payload - Data to embed in the token.
 * @param {String} expiresIn - Expiration time (e.g., '15m', '7d', '30d')
 */

export const generateToken = async (payload, expiresIn = "15m") => {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" }) // 設定演算法
    .setIssuedAt() // 設定目前的時間戳
    .setExpirationTime(expiresIn) // 設定到期的期限日期
    .sign(JWT_SECRET);
};
