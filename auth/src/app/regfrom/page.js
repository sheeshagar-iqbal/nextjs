"use client";
import React, { useState } from "react";

const page = () => {
  const [frmdata, setFrmdata] = useState({});

  function changehandler(e) {
    setFrmdata({ ...frmdata, [e.target.name]: e.target.value });
  }

  async function submitt(e) {
    e.preventDefault();
    // console.log(frmdata);
    let res = await fetch("http://localhost:3000/api/user", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(frmdata),
    });
    // console.log(res);
    
    const data = await res.json();
    //  const text = await res.text();

    // const data = text ? JSON.parse(text) : {};
    console.log(data);
  }
  return (
    <>
      <form onSubmit={submitt}>
        <label>name</label>
        <input
          name="name"
          onChange={changehandler}
          type="text"
          className="border-2"
        />{" "}
        <br />
        <label>email</label>
        <input
          name="email"
          onChange={changehandler}
          type="email"
          className="border-2"
        />{" "}
        <br />
        <label>contact</label>
        <input
          name="contact"
          onChange={changehandler}
          type="text"
          className="border-2"
        />
        <br />
        <label>password</label>
        <input
          name="password"
          onChange={changehandler}
          type="password"
          className="border-2"
        />{" "}
        <br />
        <button className="border-2">submit</button>
      </form>
    </>
  );
};

export default page;
