import jwt from "jsonwebtoken";
import User from "../models/User.js";

export const protect = async (req, res, next) => {
  try {
    let token;

    // 1. Check karein ke Header mein token hai ya nahi
    if (req.headers.authorization && req.headers.authorization.startsWith("Bearer")) {
      token = req.headers.authorization.split(" ")[1];
      
      // 2. Token Verify karein
      const decoded = jwt.verify(token, process.env.JWT_SECRET || "Admin123");
      
      // 🔍 Debugging: Terminal mein check karein ID aur Role kya aa raha hai
      console.log("Token Decoded Data:", decoded);

      // 3. Database mein User dhoondein
      const userIdToFind = decoded.userId || decoded.id;
      const user = await User.findById(userIdToFind).select("-password");

      if (!user) {
        console.log("❌ User ID database mein nahi mili!");
        return res.status(401).json({ message: "User not found" });
      }

      // 4. Role Check (IMPORTANT: Product add karne ke liye admin hona zaroori hai)
      // Hum .toLowerCase() use kar rahe hain taake 'Admin' aur 'admin' dono chal jayein
      if (user.role.toLowerCase() !== "admin") {
        console.log("❌ User admin nahi hai. Role:", user.role);
        return res.status(403).json({ message: "Access denied: Admins only" });
      }

      req.user = user;
      next();
    } else {
      return res.status(401).json({ message: "No token, authorization denied" });
    }
  } catch (error) {
    console.error("Auth Middleware Error:", error.message);
    // Agar token copy-paste mein ghalti hogi (jaise video mein brackets thay), toh yahan error aayega
    res.status(401).json({ message: "Token is not valid or expired" });
  }
};