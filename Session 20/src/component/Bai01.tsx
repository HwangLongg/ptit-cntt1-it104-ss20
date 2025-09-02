import { useState } from "react";
import Message from "./Message";
import "../../stype/Bai01.css";

export default function CheckInput() {
  const [value, setValue] = useState("");

  return (
    <div className="container">
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập vào đây"
        className="input-box"
      />

      {value.length > 5 && (
        <Message text="Chuỗi nhập vào dài hơn 5 ký tự!" type="error" />
      )}
    </div>
  );
}
