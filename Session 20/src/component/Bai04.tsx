import { useState, useEffect } from "react";
import "../../styles/Bai04.css";

export default function PageTitle() {
  const [title, setTitle] = useState("");
  useEffect(() => {
    if (title) {
      document.title = `Chào, ${title}!`;
    } else {
      document.title = "Trang web của bạn";
    }
  }, [title]);

  return (
    <div className="page-container">
      <h2>Chào mừng bạn đến với trang của chúng tôi!</h2>
      <input
        type="text"
        placeholder="Nhập tên của bạn"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <p>Tiêu đề trang sẽ thay đổi khi bạn nhập tên vào trường trên.</p>
    </div>
  );
}
