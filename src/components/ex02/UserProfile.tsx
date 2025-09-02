import React, { useState } from "react";
import './UserProfile.css'

export default function UserProfile() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [submitted, setsubmitted] = useState<boolean>(false);

  const handleChangeName = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleChangeEmail = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
  };

  const handleSubmitForm = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setsubmitted(true);
  };

  return (
    <div>
      <form onSubmit={handleSubmitForm} action="">
        <h3>Thông tin người dùng</h3>
        <input onChange={handleChangeName} type="text" placeholder="Nhập tên"/>
        <input onChange={handleChangeEmail} type="text" placeholder="Nhập email"/>
        <button onClick={handleSubmitForm} type="submit">
          Gửi
        </button>
        {submitted === true && (
          <div className="info">
            <p>Name: {name}</p>
            <p>Email: {email}</p>
          </div>
        )}
      </form>
    </div>
  );
}
