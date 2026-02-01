import React, { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

import TestTube from "../../item/test-tube.gif";
import Bloodp from "../../item/blood-pressure.gif";
import Btest from "../../item/blood-test.gif";
import { motion } from "framer-motion";
import { Scale } from "lucide-react";

const all_test = () => {
  const [medicalLabTests, setmedicalLabTests] = useState([]);
  const nevigate = useNavigate();
  const location = useLocation();
  const refo = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    const get_data = async () => {
      const lab_data = await fetch("http://localhost:3000/all_test_data");
      let dtt = await lab_data.json();
      setmedicalLabTests(dtt);
    };
    get_data();
  }, [medicalLabTests]);

  const tests = (item) => {
    let link = item.gif;
    const appy_test = (test) => {
      let h = item.testName.replace(/\s/g, "");
      nevigate(`/your_search/${h}`, { state: { id: test } });
    };
    return (
      <>
        <motion.div
          drag
          dragElastic={0.01}
          dragConstraints={refo}
          whileDrag={{ scale: 1.12 }}
          className="bg-green-400 h-[250px] rounded-lg text-center text-wrap flex flex-col justify-between container hover:bg-yellow-500"
        >
          <p className="text-2xl font-semibold hover:underline hover:cursor-pointer text-white">
            {item.testName}
          </p>
          <div className="flex items-center justify-center">
            <img src={Btest} className="w-14 rounded-lg" alt="" />
          </div>
          <div>
            <div className="flex justify-around items-center hover:bg-green-500 mx-1 py-1 rounded-xl text-white hover:underline hover:cursor-pointer">
              <p>Know More about test</p>
              <img src={Bloodp} className="w-12 rounded-lg" alt="" />
            </div>
            <div
              className="flex text-xl font-semibold underline justify-around bg-green-500 py-1 rounded-lg mt-1 hover:cursor-pointer hover:text-white"
              onClick={() => appy_test(item.testName)}
            >
              <p onC>Appy For Test</p>
              <p>{item.price}</p>
            </div>
          </div>
        </motion.div>
      </>
    );
  };
  return (
    <div
      className="min-h-screen  grid  md:grid-cols-3 sm:grid-cols-2 grid-cols-1 lg:grid-cols-5  bg-green-100 gap-4 justify-around  py-5"
      ref={refo}
    >
      {medicalLabTests.map((item) => tests(item))}
    </div>
  );
};

export default all_test;
