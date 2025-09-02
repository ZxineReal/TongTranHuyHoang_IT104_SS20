import React, { useState } from "react";
import './CheckLength.css'

export default function CheckLength() {
  const [input, setInput] = useState<string>("");

  const handleCheckLength = (event: React.ChangeEvent<HTMLInputElement>) => {
    setInput(event.target.value);
  };

  const isLongerThan5 = (str: string) => {
    return str.length > 5;
  };

  return (
    <div>
      <form action="">
        <h3>Kiểm tra độ dài chuỗi nhập vào</h3>
        <input
          onChange={handleCheckLength}
          type="text"
          name="input"
          id="input"
          placeholder="Nhập vào đây"
        />
        {isLongerThan5(input) && <div className="error">Chuỗi nhập vào dài hơn 5 kí tự</div>}
      </form>
    </div>
  );
}
