import React from "react";
import { useState, useEffect, useContext, useRef } from "react";
import test from "../item/test.svg";
import bar from "../item/3bar.svg";
import sr from "../item/search.svg";
import signupp from "../item/system-solid-59-email.gif" 
import loginn from "../item/system-solid-8-account.gif"
import homee from "../item/system-solid-41-home.gif"
import likee from "../item/system-solid-156-thumbs-up-down.gif"
import trending from "../item/system-solid-161-trending-flat.gif"
import circlee from "../item/system-solid-719-spinner-circle.gif"
import circlee2 from "../item/system-solid-733-spinner-turbine.gif"
import { Link, useNavigate } from "react-router-dom";
import logo from "../item/nrrrt.png";
import { login_detail } from "../Contex/context";
import { getcookies } from "../../cookie_utilites";
import { motion, useScroll } from "framer-motion";
const Navbar = () => {
  const [show, setshow] = useState(false);
  const nevoigate = useNavigate();
  const [search, setsearch] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [login_name, setlogin_name] = useState("Login here");
  const bars = useRef(null);
  const nevigate = useNavigate();
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const scrool = () => {
    if (window.scrollY > 10) {
      setshow(true);
    } else {
      setshow(false);
    }
  };

  useEffect(() => {
    const cookie = getcookies("User");
    if (cookie) {
      setlogin_name(cookie.name);
    }
  }, []);
  useEffect(() => {
    window.addEventListener("scroll", scrool);
  }, []);
  const handlelogin = () => {
    const cookie = getcookies("User");
    if (cookie) {
      nevigate("/home");
    } else {
      nevigate("/login");
    }
  };
  const handlelogout = () => {
    const cookie = getcookies("User");
    if (cookie) {
      nevigate("/logout");
    } else {
      nevigate("/login");
    }
  };
  const handleselect = (e) => {
    if (e.target.value == "login") handlelogin();
    else handlelogout();
  };

  const medicalLabTests = [
    "Complete Blood Count (CBC)",
    "Basic Metabolic Panel (BMP)",
    "Comprehensive Metabolic Panel (CMP)",
    "Liver Function Tests (LFTs)",
    "Renal Function Panel (RFT)",
    "Lipid Profile",
    "Thyroid Function Tests",
    "Coagulation Panel",
    "Urinalysis (UA)",
    "Blood Glucose Test",
    "Serum Electrolytes",
    "Cultures (e.g., blood, urine)",
    "Genetic Testing",
    "Immunological Tests",
    "Hormone Tests",
    "Toxicology Screen",
    "Tumor Markers",
    "Microbiology Tests",
    "Viral Tests",
    "Allergy Tests",
    "Cardiac Enzyme Tests",
    "Bone Markers",
    "Arterial Blood Gas (ABG) Tests",
    "Drug Monitoring Tests",
    "Pregnancy Tests",
    "Pathology Tests",
    "Radiology Imaging Tests (e.g., X-ray, CT scan, MRI)",
    "Endoscopy and Biopsy",
    "Electrocardiogram (ECG or EKG)",
    "Echocardiogram (ECHO)",
    "Holter Monitor",
    "Pulmonary Function Tests (PFTs)",
    "Sleep Studies",
    "DEXA Scan (Bone Density Test)",
    "Electromyography (EMG)",
    "Nerve Conduction Studies (NCS)",
  ];

  const handlesearch = (e) => {
    const searchTerm = e.target.value.toLowerCase();
    setsearch(searchTerm);

    // Reset search results if search term is empty
    if (searchTerm.trim() === "") {
      setSearchResults([]);
      return;
    }

    // Perform search logic here (for demo purposes, just filtering the medicalLabTests array)
    const results = medicalLabTests.filter((test) =>
      test.toLowerCase().includes(searchTerm)
    );
    setSearchResults(results);
  };
  const handlepost=()=>{
    const cookie = getcookies("User");
    if(cookie){
      nevigate(`/posts/${cookie.name}`);
    }else{
      alert("you have to login first");
      nevigate('/login');
    }
  }

  const show_search = () => {
    if (searchResults.length === 0) {
      return null;
    }
    const searched = (item) => {
      let h = item.replace(/\s/g, "");
      bars.current.style.display = "none";
      nevoigate(`/your_search/${h}`, { state: { id: item } });
    };

    return (
      <div
        className="absolute bg-white border font-serif rounded-md border-gray-300 mt-1 w-60 z-50 max-h-[400px] overflow-y-auto"
        ref={bars}
      >
        {searchResults.map((result, index) => (
          <div
            key={index}
            className="px-2 py-1 hover:bg-gray-100 cursor-pointer"
          >
            <p onClick={() => searched(result)}>{result}</p>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="sticky top-0 z-10 bg-white w-full">
      {/* <div className='sticky h-2'></div> */}
      <div className="flex justify-around h-12 max-[1000px]:justify-between  items-center text-white underline bg-green-800">
        <motion.div
          initial={{ x: "100%" }}
          animate={{ x: "calc(0vw)" }}
          exit={{ x: "0%" }}
          transition={{ duration: "1" }}
          className="flex w-1/4 max-[1000px]:w-2/5 justify-around items-center"
        >
          <select
            name=""
            id=""
            className="bg-transparent bg-green-900 h-10 hover:bg-green-950 hover:cursor-pointer"
          >
            <option value="G">Gorakhpur </option>
          </select>
          <div className="hover:text-green-400 max-[460px]:hidden hover:cursor-pointer">
            An Indian Company
          </div>
        </motion.div>

        <div className="w-1/4 max-[1000px]:w-2/5 max-[460px]:hidden ">
          {" "}
          <motion.ul
            initial={{ x: "-100%" }}
            animate={{ x: "calc(0vw)" }}
            exit={{ x: "0%" }}
            transition={{ duration: "1" }}
            className="list-none flex justify-around"
          >
            <li className="hover:text-green-400 hover:cursor-pointer">
              <Link to="/contact-us">Contact us</Link>
            </li>
            <li className="hover:text-green-400 hover:cursor-pointer  max-[630px]:hidden ">
              <Link to="/privacy-policy">Privacy Policy</Link>{" "}
            </li>
            <li className="hover:text-green-400 hover:cursor-pointer">
              <btn onClick={handlepost} >View Posts here..</btn>
            </li>
          </motion.ul>
        </div>
      </div>
      <div>
        <div className="flex z-20 justify-around  text-white py-2 items-center">
          <p className="text-slate-700 font-bold text-3xl hover:cursor-pointer hover:text-green-700">
            {" "}
            <Link to="/">
              {" "}
              <img src={logo} alt="" className="w-40 rounded-lg" />{" "}
            </Link>{" "}
          </p>
          <motion.ul
            initial={{ x: "100%" }}
            animate={{ x: "calc(0vw)" }}
            exit={{ x: "0%" }}
            transition={{ duration: "1" }}
            className="flex gap-5"
          >
            <li className="w-auto bg-green-800 px-3 h-8 flex items-center rounded-lg hover:bg-green-500 hover:cursor-pointer max-[460px]:hidden ">
              <img src={homee} alt="" className="invert w-6" />
              <Link to="/form">Book a Lab visit</Link>
            </li>
            <li className="w-auto bg-green-800 px-3 h-8 flex items-center rounded-lg hover:bg-green-500 hover:cursor-pointer max-[630px]:hidden ">
              <img src={signupp} alt="" className="invert w-6 mr-1" />
              <Link to="/signup">Sign up Now</Link>{" "}
            </li>
            <li className="w-auto bg-green-800 px-3 h-8 flex items-center rounded-lg hover:bg-green-500 hover:cursor-pointer">
              <img src={loginn} alt="" className="invert w-6" />{" "}
              <select
                name=""
                className="bg-transparent border-0"
                onChange={handleselect}
              >
                <option
                  value="login"
                  className="bg-green-800 hover:bg-green-500"
                >
                  {login_name}
                </option>{" "}
                <option
                  value="Logout"
                  className="bg-green-800 hover:bg-green-500"
                >
                  Logout
                </option>
              </select>
            </li>
          </motion.ul>
        </div>
        <motion.div
          style={{ scaleX: scrollYProgress }}
          className="h-1 bg-green-500 rounded-sm w-[99%]"
        ></motion.div>
      </div>

      <div className="border border-gray-300">
        <div
          className={` relative z-0 flex justify-around   ${
            show && "to_hide"
          } to_show top-0   items-center`}
        >
          <ul className="flex gap-6 text-green-700">
            <li className="hover:cursor-pointer hover:text-green-950">
              <Link to="/login">Patients</Link>
            </li>
            <li className="hover:cursor-pointer hover:text-green-950 max-[500px]:hidden">
              <Link to="/login">HealthCare Provider</Link>{" "}
            </li>
            <li className="hover:cursor-pointer hover:text-green-950 max-[500px]:hidden">
              Corporate Customer
            </li>
            <li className="hover:cursor-pointer hover:text-green-950 max-[500px]:hidden">
              <Link to="/terms-and-condition">Terms & Services</Link>
            </li>
            <li className="hover:cursor-pointer hover:text-green-950 min-[500px]:hidden pl-2">
              <Link onClick={handlepost}>Posts</Link>
            </li>

          </ul>

          <div>
            <div className="flex gap-3 items-center px-2">
              <div className="relative h-11 w-30 flex items-center">
                <input
                  placeholder="Search"
                  className="peer h-full w-full border-b border-green-gray-200 bg-transparent pt-4 pb-1.5 font-sans text-sm font-normal text-green-gray-700 outline outline-0 transition-all placeholder-shown:border-green-gray-200 focus:border-gray-500 focus:outline-0 disabled:border-0 disabled:bg-green-gray-50 placeholder:opacity-0 focus:placeholder:opacity-100"
                  onChange={handlesearch}
                />
                <label className="after:content[' '] pointer-events-none absolute left-0  -top-1.5 flex h-full w-full select-none !overflow-visible truncate text-[11px] font-normal leading-tight text-gray-500 transition-all after:absolute after:-bottom-1.5 after:block after:w-full after:scale-x-0 after:border-b-2 after:border-gray-500 after:transition-transform after:duration-300 peer-placeholder-shown:text-sm peer-placeholder-shown:leading-[4.25] peer-placeholder-shown:text-green-gray-500 peer-focus:text-[11px] peer-focus:leading-tight peer-focus:text-gray-900 peer-focus:after:scale-x-100 peer-focus:after:border-gray-900 peer-disabled:text-transparent peer-disabled:peer-placeholder-shown:text-green-gray-500">
                  Search
                </label>
                <span className="hover:cursor-pointer">
                  <img className="w-9" src={sr} alt="" />{" "}
                </span>
              </div>
              <div>
                <img src={bar} className="w-9 hover:cursor-pointer" alt="" />{" "}
              </div>
            </div>
            {show_search()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
