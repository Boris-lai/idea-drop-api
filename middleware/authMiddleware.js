import { jwtVerify } from "jose";
import dotenv from "dotenv";
dotenv.config();
import User from "../models/User.js";
import { JWT_SECRET } from "../utils/getJwtSecret.js";

// 檢查 header 裡是否有此使用者的 token，如果有就把 token 抽出來
// 並且丟給 jwtVerify 去驗證之後，傳回 payload，
// 傳回之後再把它丟到 db 去尋找該 user，之後再把此 user 設定成 req.user
export const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      res.status(401);
      throw new Error("Not authorized, no token");
    }

    const token = authHeader.split(" ")[1];
    const { payload } = await jwtVerify(token, JWT_SECRET);

    const user = await User.findById(payload.userId).select("_id name email");

    if (!user) {
      res.status(401);
      throw new Error("User not found");
    }

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
    res.status(401);
    next(new Error("Not authorized, token failed"));
  }
};
