import { useState } from "react";

type Props = {
  setPage: (page: "login" | "register") => void;
};

function Register({ setPage }: Props) {
  const [studentId, setStudentId] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!studentId || !fullName || !email || !password || !confirmPassword) {
      setError("กรุณากรอกข้อมูลให้ครบ");
      return;
    }

    if (password !== confirmPassword) {
      setError("รหัสผ่านไม่ตรงกัน");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studentId,
          fullName,
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }
      if (res.ok) {
        alert("สมัครสมาชิกสำเร็จ");
        setPage("login");
      } else {
        alert(data.message);
      }

      alert("สมัครสมาชิกสำเร็จ 🎉");
      setPage("login");
    } catch (err) {
      setError("เชื่อมต่อเซิร์ฟเวอร์ไม่ได้");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-500 to-gray-200">
      <div className="bg-white w-[420px] p-8 rounded-2xl shadow-xl text-center">
        <h2 className="text-2xl font-bold mb-1">สร้างบัญชีใหม่</h2>
        <p className="text-gray-500 mb-6">กรอกข้อมูลเพื่อสมัครเข้าใช้งาน</p>

        <form onSubmit={handleRegister}>
          <input
            placeholder="รหัสประจำตัว"
            value={studentId}
            onChange={(e) => setStudentId(e.target.value)}
            className="w-full mb-3 px-4 py-2 rounded-full bg-gray-200"
          />

          <input
            placeholder="ชื่อ–นามสกุล"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full mb-3 px-4 py-2 rounded-full bg-gray-200"
          />

          <input
            placeholder="อีเมล"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-3 px-4 py-2 rounded-full bg-gray-200"
          />

          <input
            type="password"
            placeholder="รหัสผ่าน"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mb-3 px-4 py-2 rounded-full bg-gray-200"
          />

          <input
            type="password"
            placeholder="ยืนยันรหัสผ่าน"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full mb-4 px-4 py-2 rounded-full bg-gray-200"
          />

          {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

          <button className="w-full bg-blue-500 text-white py-2 rounded-full">
            ลงทะเบียน
          </button>
        </form>

        <p className="text-sm mt-4">
          มีบัญชีอยู่แล้ว?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => setPage("login")}
          >
            เข้าสู่ระบบ
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;
