import { useState } from "react";

type Props = {
  setPage: (page: "login" | "register" | "home") => void;
};

function Login({ setPage }: Props) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    setError("");

    try {
      const res = await fetch("http://localhost:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "เข้าสู่ระบบไม่สำเร็จ");
        return;
      }
      if (res.ok) {
        localStorage.setItem("user", JSON.stringify(data.user));
        setPage("home");
      } else {
        alert(data.message);
      }

      // ✅ Login สำเร็จ
      localStorage.setItem("user", JSON.stringify(data.user));
      setPage("home"); // 👈 เด้งไปหน้า Home
    } catch (err) {
      setError("ไม่สามารถเชื่อมต่อเซิร์ฟเวอร์ได้");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-500 to-gray-200">
      <div className="bg-white w-[380px] p-8 rounded-2xl shadow-xl text-center">
        <h2 className="text-2xl font-bold mb-1">ยินดีต้อนรับ</h2>
        <p className="text-gray-500 mb-6">กรุณาเข้าสู่ระบบเพื่อใช้งาน</p>

        {/* Email */}
        <div className="text-left mb-4">
          <label className="text-sm">อีเมล:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-full bg-gray-200 focus:outline-none"
          />
        </div>

        {/* Password */}
        <div className="text-left mb-4">
          <label className="text-sm">รหัสผ่าน:</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full mt-1 px-4 py-2 rounded-full bg-gray-200 focus:outline-none"
          />
        </div>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <button
          onClick={handleLogin}
          className="w-full bg-blue-500 text-white py-2 rounded-full hover:bg-blue-600 transition"
        >
          เข้าสู่ระบบ
        </button>

        <div className="text-sm mt-4 text-blue-500 cursor-pointer">
          ลืมรหัสผ่าน?
        </div>

        <div className="text-sm mt-2">
          ยังไม่มีบัญชี?{" "}
          <span
            className="text-blue-500 cursor-pointer"
            onClick={() => setPage("register")}
          >
            สมัครสมาชิก
          </span>
        </div>
      </div>
    </div>
  );
}

export default Login;
