import React, { useEffect, useState } from "react";

export default function PageTitle() {
  const [title, setTitle] = useState<string>("Trang web của bạn");

  useEffect(() => {
    document.title = title;
  }, [title]);

  const handleChangeTitle = (event: React.ChangeEvent<HTMLInputElement>) => {
    setTitle(event.target.value);
  };
  return (
    <div>
      <form action="">
        <h2>Chào mừng bạn đến với trang của chúng tôi</h2>
        <input onChange={handleChangeTitle} type="text" name="" id="" />
        <p>Tiêu đề của trang sẽ thay đổi khi bạn nhập vào trường trên</p>
      </form>
    </div>
  );
}
