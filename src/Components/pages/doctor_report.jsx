import React from "react";
import { useNavigate, Link } from "react-router-dom";
import { useEffect, useState } from "react";

import Navbar from "./other_navbar";
const doctor_report = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const [deta, setdeta] = useState([]);

  const get_data = async () => {
    let data = await fetch("http://localhost:3000/doctor_rep");
    let h = await data.json();
    setdeta(h);
  };
  useEffect(() => {
    get_data();
  }, []);

  const show_detail = (item) => {
    return (
      <>
        <tr className="hover:bg-slate-300  rounded-lg h-10 text-left text-lg text-white hover:text-blue-600 font-semibold my-2  text-wrap ">
          <td className="w-1/12">{item.name}</td>
          <td className="max-[800px]:hidden w-1/12">{item.email}</td>
          <td className="w-1/12">{item.age} </td>
          <td className="w-4/12">
            {" "}
            {item.test.map((ii, index) => (
              <span key={index}>{ii} , </span>
            ))}
          </td>
          <td className="max-[570px]:hidden w-1/12">{item.number} </td>
          <td className="max-[1000px]:hidden w-1/12">{item.address} </td>
          <td className="underline hover:cursor-pointer w-1/12 ">
            <a href="src/assets/report.pdf" download="report" target="_blank">
              Download report
            </a>
          </td>
        </tr>
      </>
    );
  };

  return (
    <div className="px-3">
      <Navbar />
      <div className="h-screen bg-green-400 my-2 py-2 pl-3 rounded-lg overflow-y-auto ">
        <table className="w-full text-left px-4 flex-col justify-evenly">
          <thead className="w-full underline text-xl flex-col justify-around  ">
            <tr className="gap-3 flex-col justify-around">
              <th>Name</th>
              <th className="max-[800px]:hidden">Email</th>
              <th>Age</th>
              <th className="text-center max-w-[200px]">Test</th>
              <th className="max-[570px]:hidden">Number</th>
              <th className="max-[1000px]:hidden">Address</th>
              <th>Report</th>
            </tr>
          </thead>
          <tbody className="py-1 px-1 flex-col justify-around">
            {deta.map((item) => show_detail(item))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default doctor_report;
