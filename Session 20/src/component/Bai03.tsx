import { useEffect } from "react";
import "../../styles/Bai03.css";

export default function Welcome() {
  useEffect(() => {
    console.log("Component đã được render lần đầu!");
  }, []);

  return (
    <div className="welcome-box">
      <h1>Chào mừng bạn đến với ứng dụng của chúng tôi!</h1>
    </div>
  );
}
