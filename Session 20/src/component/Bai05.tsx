import { useState, useEffect } from "react";
import "../../styles/Bai05.css";

export default function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer đã được dừng.");
    };
  }, []);

  return (
    <div className="timer-container">
      <h2>Bộ đếm thời gian</h2>
      <p>Số giây đã trôi qua: <span>{count}</span></p>
    </div>
  );
}
