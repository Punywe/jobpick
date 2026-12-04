import jwt from "jsonwebtoken";

export function verifyToken(req, res, next) {
  try {
    const authHeader = req.headers.authorization;

    // 1. เช็กว่าส่ง Authorization header มาไหมและขึ้นต้นด้วย "Bearer " หรือเปล่า
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "กรุณาเข้าสู่ระบบก่อนใช้งาน",
      });
    }

    // 2. แยกเอาเฉพาะตัว token ออกมาจาก "Bearer <token>"
    const token = authHeader.split(" ")[1];

    // 3. ตรวจสอบความถูกต้องและวันหมดอายุของ token ด้วย JWT_SECRET
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 4. แนบข้อมูลที่ถอดได้ (เช่น user_id, role) ไปกับ req ให้ Controller เส้นถัดไปใช้ต่อ
    req.user = decoded;

    next();
  } catch (err) {
    // กรณี token หมดอายุ หรือปลอมแปลง/ไม่ถูกต้อง
    return res.status(401).json({
      message: "Token ไม่ถูกต้องหรือหมดอายุ กรุณาเข้าสู่ระบบใหม่",
    });
  }
}