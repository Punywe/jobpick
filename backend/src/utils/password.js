import bcrypt from "bcrypt";

// จำนวนรอบของการทำ Salt (ค่า 10 เป็นมาตรฐานที่ปลอดภัยและไม่ช้าจนเกินไป)
const SALT_ROUNDS = 10;

// ฟังก์ชันแปลงรหัสผ่านธรรมดา -> เป็นรหัสผ่านที่ hash แล้ว
export async function Hashpass(password) {
  if (!password) {
    throw new Error("กรุณาระบุรหัสผ่านก่อนทำการ hash");
  }

  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  return hashedPassword;
}

// ฟังก์ชันเอาไว้ใช้ตอน Login เพื่อเทียบว่า plainPassword ตรงกับ hashedPassword ใน DB ไหม
export async function Verifypass(plainPassword, hashedPassword) {
  if (!plainPassword || !hashedPassword) {
    return false;
  }

  return await bcrypt.compare(plainPassword, hashedPassword);
}