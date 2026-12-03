"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const page = () => {
  const [Formdata, setFrmdata] = useState({});
  const navigate = useRouter();
  function frmhandler(e) {
    let { name, value } = e.target;

    setFrmdata({ ...Formdata, [name]: value });
  }
  async function submitfrm(e) {
    e.preventDefault();
    console.log(Formdata);
    let res = await fetch("http://localhost:3000/api/product", {
      method: "POST",
      headers: {
        "Content-type": "application/json",
      },
      body: JSON.stringify(Formdata),
    });
    let data = await res.json();
    console.log(data);
    navigate.push("/usershow");
  }

  return (
    <>
      <form onSubmit={submitfrm} className="min-h-screen flex items-center justify-center bg-slate-100 px-4"
      >
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl">
          <h2 className="text-3xl font-bold text-center text-slate-800 mb-2">
             User Registration
          </h2>

          <p className="text-center text-slate-500 mb-8">
            Please enter your details below
          </p>

          <div className="mb-5">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Name
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter your name"
              onChange={frmhandler}
              value={Formdata.name}
              className="w-full px-4 py-3 border  text-blue-500 border-slate-300 rounded-lg
        outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        transition duration-200"
            />
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Age
            </label>

            <input
              type="number"
              name="age"
              placeholder="Enter your age"
              onChange={frmhandler}
              value={Formdata.age}
              className="w-full px-4 py-3 border text-blue-500 border-slate-300 rounded-lg
        outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500
        transition duration-200"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700
      text-white font-semibold py-3 rounded-lg
      shadow-md hover:shadow-lg transition duration-200"
          >
            Submit
          </button>
        </div>
      </form>
    </>
  );
};

export default page;
