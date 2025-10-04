import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    axios
 axios
  .get("https://hello-world-delta-pink.vercel.app/api/hello")
  .then((res) => setMessage(res.data.message))
  .catch((err) => console.error("Error:", err));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>React + Node Integration ✅</h1>
      <p>{message || "hi maria welcome to backend"}</p>
    </div>
  );
}

export default App;
