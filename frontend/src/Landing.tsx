type Props = {
  setPage: (page: "login") => void;
};

function Landing({ setPage }: Props) {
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

        <button
          onClick={() => setPage("login")}
          className="flex items-center gap-2 border px-4 py-1 rounded-full text-blue-500 hover:bg-blue-50"
        >
          👤 Login
        </button>
      </div>

      {/* ===== Hero ===== */}
      <div
        className="h-[420px] bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74')",
        }}
      >
        <div className="text-center text-white bg-black/50 p-6 rounded-xl">
          <h1 className="text-3xl font-bold mb-2">
            ระบบจัดการข้อมูลเทรนเนอร์นักศึกษา
          </h1>
          <p className="mb-4">
            สาขาวิชาวิทยาการคอมพิวเตอร์ คณะวิทยาศาสตร์และเทคโนโลยี
          </p>

          <button
            onClick={() => setPage("login")}
            className="bg-blue-500 px-6 py-2 rounded-full hover:bg-blue-600"
          >
            เข้าสู่ระบบ
          </button>
        </div>
      </div>
    </div>
  );
}

export default Landing;
