type User = {
  fullName: string;
  email: string;
};

function Home() {
  const user: User | null = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  if (!user) {
    return <p className="text-center mt-10">กรุณาเข้าสู่ระบบ</p>;
  }

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.reload(); // กลับไปหน้า Login
  };

  return (
    <div className="min-h-screen bg-gray-200">
      {/* ===== Navbar ===== */}
      <div className="bg-white border-b-4 border-blue-500 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <span className="text-xl">📘</span>
          <h1 className="font-bold text-lg">
            ระบบจัดการเทรนเนอร์
          </h1>
        </div>

        <div className="flex items-center gap-4">
          <span>{user.fullName}</span>
          <span className="text-xl">👤</span>

          {/* 🔴 Logout */}
          <button
            onClick={handleLogout}
            className="text-sm text-red-500 hover:underline"
          >
            ออกจากระบบ
          </button>
        </div>
      </div>

      {/* ===== Menu ===== */}
      <div className="bg-white px-6 py-2 border-b">
        <p className="font-medium">หน้าแรก</p>
      </div>

      {/* ===== Profile Card ===== */}
      <div className="flex justify-center mt-16">
        <div className="bg-white w-[420px] rounded-xl shadow-lg text-center p-6">
          <div className="flex justify-center -mt-14 mb-3">
            <div className="w-24 h-24 bg-gray-300 rounded-full flex items-center justify-center text-4xl">
              👤
            </div>
          </div>

          <h2 className="font-bold text-lg">{user.fullName}</h2>
          <p className="text-gray-500 text-sm mb-6">{user.email}</p>

          <button className="bg-blue-500 text-white px-6 py-2 rounded-full hover:bg-blue-600">
            + เพิ่มลูกเทรน
          </button>
        </div>
      </div>
    </div>
  );
}

export default Home;
