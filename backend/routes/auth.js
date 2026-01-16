const express = require("express");
const User = require("../models/User");

const router = express.Router();

/* ===== REGISTER ===== */
router.post("/register", async (req, res) => {
  console.log("REGISTER BODY:", req.body);

  const { studentId, fullName, email, password } = req.body;

  if (!studentId || !fullName || !email || !password) {
    return res.status(400).json({ message: "กรุณากรอกข้อมูลให้ครบ" });
  }

  try {
    const exists = await User.findOne({ email });
    if (exists) {
      return res.status(400).json({ message: "อีเมลนี้ถูกใช้แล้ว" });
    }

    const user = await User.create({
      studentId,
      fullName,
      email,
      password,
    });

    res.status(201).json({ message: "สมัครสำเร็จ", user });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

/* ===== LOGIN ===== */
router.post("/login", async (req, res) => {
  console.log("LOGIN BODY:", req.body); // 👈 สำคัญมาก

  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: "กรุณากรอกอีเมลและรหัสผ่าน" });
  }

  const user = await User.findOne({ email });

  if (!user) {
    return res.status(401).json({ message: "ไม่พบบัญชีผู้ใช้" });
  }

  if (user.password !== password) {
    return res.status(401).json({ message: "รหัสผ่านไม่ถูกต้อง" });
  }

  res.json({
    message: "เข้าสู่ระบบสำเร็จ",
    user: {
      id: user._id,
      fullName: user.fullName,
      email: user.email,
    },
  });
});


module.exports = router;
