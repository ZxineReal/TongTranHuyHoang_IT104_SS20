import React, { useReducer } from "react";
import "./UserForm.css"; 

interface UserState {
  name: string;
  email: string;
}

type Action =
  | { type: "SET_NAME"; payload: string }
  | { type: "SET_EMAIL"; payload: string };

const userReducer = (state: UserState, action: Action): UserState => {
  switch (action.type) {
    case "SET_NAME":
      return { ...state, name: action.payload };
    case "SET_EMAIL":
      return { ...state, email: action.payload };
    default:
      return state;
  }
};

export default function UserForm() {
  const [state, dispatch] = useReducer(userReducer, { name: "", email: "" });

  return (
    <div className="form-container">
      <h2>User Information Form</h2>

      <div className="form-group">
        <label>Tên:</label>
        <input
          type="text"
          value={state.name}
          onChange={(e) => dispatch({ type: "SET_NAME", payload: e.target.value })}
        />
      </div>

      <div className="form-group">
        <label>Email:</label>
        <input
          type="email"
          value={state.email}
          onChange={(e) => dispatch({ type: "SET_EMAIL", payload: e.target.value })}
        />
      </div>

      <div className="info-box">
        <h4>Thông tin người dùng:</h4>
        <p>Tên: {state.name || "(Chưa nhập)"}</p>
        <p>Email: {state.email || "(Chưa nhập)"}</p>
      </div>
    </div>
  );
}
