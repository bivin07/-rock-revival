import { useEffect, useState } from "react";
import "./App.css";
import "./index.css";

import Home from "./pages/Home";
import Loader from "./components/Loader";

function App() {
  const [loading, setLoading] = useState(true);
  const [exit, setExit] = useState(false);

  useEffect(() => {
    // Start exit animation
    const exitTimer = setTimeout(() => {
      setExit(true);
    }, 1400);

    // Remove loader completely
    const removeTimer = setTimeout(() => {
      setLoading(false);
    }, 2000);

    return () => {
      clearTimeout(exitTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  return (
    <>
      {loading && <Loader isExiting={exit} />}
      {!loading && <Home />}
    </>
  );
}

export default App;
