import React, { useState, useRef, useEffect } from "react";
import "./Modal.css";

export default function Modal() {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  return (
    <div className="container">
      <h1>Ứng dụng React với Modal và Focus Input</h1>
      <button className="open-btn" onClick={() => setIsOpen(true)}>
        Mở Modal
      </button>

      {isOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <h3>Đăng nhập</h3>
            <input
              ref={inputRef}
              type="text"
              placeholder="Nhập tên người dùng"
            />
            <br />
            <button className="close-btn" onClick={() => setIsOpen(false)}>
              Đóng 
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
