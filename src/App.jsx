import { useEffect, useState } from "react";
import Calculator from "./components/Calculator";
import Skeleton from "./components/Skeleton";
import "./App.css";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => setLoading(false), 1500);
  }, []);

  return (
    <div className="app">
      {loading ? <Skeleton /> : <Calculator />}
    </div>
  );
}

export default App;
