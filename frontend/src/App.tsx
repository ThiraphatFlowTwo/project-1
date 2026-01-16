import { useEffect, useState } from "react";
import Landing from "./Landing";
import Login from "./Login";
import Register from "./Register";
import Home from "./Home";

function App() {
  const [page, setPage] = useState<
    "landing" | "login" | "register" | "home"
  >("landing");

  useEffect(() => {
    const user = localStorage.getItem("user");
    if (user) {
      setPage("home");
    }
  }, []);

  return (
    <>
      {page === "landing" && <Landing setPage={setPage} />}
      {page === "login" && <Login setPage={setPage} />}
      {page === "register" && <Register setPage={setPage} />}
      {page === "home" && <Home />}
    </>
  );
}

export default App;
