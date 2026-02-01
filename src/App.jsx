import { useEffect, useState,useRef,useContext } from 'react'
import './App.css'
import ReactDOM from 'react-dom';
import forwardd from "./item/forward.svg"
import Footer from './Components/Footer';
import { Navigate, Route, useNavigate } from 'react-router-dom';
import backward from "./item/backward.svg"
import Navbar from './Components/Navbar'
import check from "./item/check.gif"
import signupp from "./item/system-solid-59-email.gif" 
import loginnop from "./item/system-solid-8-account.gif"
import homee from "./item/system-solid-41-home.gif"
import likee from "./item/system-solid-156-thumbs-up-down.gif"
import trending from "./item/system-solid-161-trending-flat.gif"
import circlee from "./item/system-solid-719-spinner-circle.gif"
import circlee2 from "./item/system-solid-733-spinner-turbine.gif"
import { Routes } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Form from './Components/pages/Form';
import { Link } from 'react-router-dom';
import Popup from "./Components/pages/popup"
import { login_detail } from '../src/Contex/context'
import {getcookies} from "../cookie_utilites";
import { motion, useScroll } from "framer-motion"
import { X } from 'lucide-react';
import gsap from "gsap";
import Typewriter from "typewriter-effect";
 
function App() {
  
  const gsp=()=>{
    const tl = gsap.timeline({
      scrollTrigger: {
        scrub: 1,
        pin: true,
        trigger: "#pin-windmill",
        start: "50% 50%",
        endTrigger: "#pin-windmill-wrap",
        end: "bottom 50%",
      },
    });
    
    tl.to("#pin-windmill-svg", {
      rotateZ: 900,
    });
  }
  gsp();

const loginn=useContext(login_detail);

  const arr = [
    {
      title: "Over 95% of Cervical Cancer occur due Medical Malpractices",
      description: "LifeLabs is the largest provider of specialty laboratory testing services in Canada.",
      link: "https://lifelabs.azureedge.net/lifelabs-wp-cdn/2023/11/LifeLabs-LL-Web-Banner-Klinrisk-World-Kidney-Day-2-1.png",
      btn :"Show More About Hiv"
    },
    {
    
      title: "LifrMedLab is specializing in innovative diagnostic services laboratory technologies",
      description: "heir comprehensive testing solutions are designed to enhance patient care and support healthcare professionals with accurate and timely results.",
       link: "https://lifelabs.azureedge.net/lifelabs-wp-cdn/2023/11/LL-Web-Banner-HPV-Cervical-Cancer.jpg",
       btn :"Apply for Test"
    }
    ,
    {
    
      title: "LifrMedLab is specializing in innovative diagnostic services laboratory technologies",
      description: "heir comprehensive testing solutions are designed to enhance patient care and support healthcare professionals with accurate and timely results.",
       link: "https://d3fbjrz68b519c.cloudfront.net/wp-content/uploads/2019/08/16114316/BN_page_fullwidth_cover_image_healthcare-4.jpg",
       btn :"Apply for Test"
    }
  ];
  const h = useRef(''); 
  const d = useRef('');
  const l = useRef('');
  const [count, setCount] = useState(0);
  const [index, setindex] = useState(0);
  const [mouseup, setmouseup] = useState(false);
  const [moused, setmoused] = useState(false);
  const nevigate=useNavigate();
  const refi = useRef(null)
  const handlemd =(e)=>{
    setmoused(true);
    setmouseup(false);

  }
  const handlemu =(e)=>{
    setmoused(false);
    setmouseup(true);

  }
  useEffect(() => {
     window.scrollTo(0,140)
  }, [])
  
  const handleleave =(e)=>{
   if(mouseup)  setindex(index=>((index + 1) % arr.length));
   else setindex(index=>((index - 1 + arr.length) % arr.length));

  }
 
  const set_things = (index) => {
    return {
      title: arr[index].title,
      description: arr[index].description,
      btn: arr[index].btn,
      backgroundImage: `url("${arr[index].link}")`
    }
  };
 
 useEffect(() => {
  
     const interval=setInterval(() => {
      setindex(index=>(index + 1) % arr.length);
     }, 3000);
   return () => {
     clearInterval(interval);
   }
 }, []);
 useEffect(() => {
    setcurrent(set_things(index));
 }, [index])
 

 const changi=(event)=>{
  if(event.deltaX > 0) {
   
    setindex((index + 1) % arr.length);
  }
  else if(event.deltaX < 0){
  
    setindex((index - 1 + arr.length) % arr.length);
  }
 }
 const forward=()=>{
  setindex(index=>(index + 1) % arr.length);
 }
 const back=()=>{
  setindex((index - 1 + arr.length) % arr.length);
 }
 const [showpop, setshowpop] = useState(false);
 useEffect(() => {
  const cookie=getcookies("User");
    
      if(cookie){
        setshowpop(false);
      }
  else{
    setTimeout(() => {
      setshowpop(true);
 }, 2000);
  }
   
 }, [])


 const homedel=()=>{
    nevigate('/form',{state:{id:"Get a blood text at home"}})
 }
 const cookie = getcookies('User');
 const [current, setcurrent] = useState(set_things(0));


  return (
    
  <>
    
   <div className='min-h-screen pb-3'>
   {showpop &&  <Popup  onclose={()=>setshowpop(false)} />}
    <div className=' flex  h-[420px] items-center max-[550px]:p-1 pl-10 bg_change justify-between pr-5 hover:cursor-pointer'style={{ backgroundImage: current.backgroundImage }} onMouseDown={handlemd} onTouchEnd={handleleave} onMouseUp={handlemu}>
      <div className='flex gap-5'><img src={backward} className='w-4 hover:cursor-pointer hover:invert  ' onClick={back} alt="" />
       <div className='w-2/5 max-[950px]:w-3/5 max-[700px]:w-4/5 px-4   gap-2 rounded-xl' >
        <p  className='text-black py-3 font-bold max-[460px]:text-xl  text-3xl' ref={h}>{current.title}  </p>
        <p className='text-sm pb-4' ref={d}>{current.description}</p>
        <button className='bg-red-600 px-2 py-3 text-white rounded-lg' ref={l}>{current.btn}</button>
       </div></div>
       <img src={forwardd} className='w-4 hover:invert' onClick={forward} alt="" />
    </div>
    <div className='flex max-[900px]:flex-col gap-4 items-center justify-around py-3 px-1' >


      <motion.div initial={{x:"100%"}} animate={{ x: "calc(0vw)" }}  exit={{x:"0%"}} transition={{duration:'1'}}  className='w-2/5 max-[900px]:w-4/5 max-[550px]:w-full  h-auto bg-green-100 hover:bg-green-200  rounded-lg pb-3 px-3 '>
 <p className='text-3xl font-bold hover:text-green-600 pt-4'>
  <Typewriter
                onInit={(typewriter) => {
                    typewriter
                        .typeString("Welcome to Lifemedlabs")
                        .pauseFor(100)
                        .deleteAll()
                        .typeString("I'm a Patient")
                        .start();
                }}
            />

 </p>
 <p className='text-lg py-5'>
  Your health is our priority. That’s why our goal is to provide caring, efficient, reliable, and high-quality testing services to support you in effectively managing your health.</p>
  <div className='grid grid-cols-2 max-[500px]:grid-cols-1 pb-1 items-start min-h-[250px] gap-3'>
    
   <p> <button className= 'bg-red-500 px-3  rounded-lg h-8 text-white hover:bg-red-600'><Link to="/all_test">Test & Services</Link> </button></p>
    <p>  <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600'><a target='_blank' href="https://www.google.com/maps/">Find a Location</a></button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' ><Link to="/form" >Book an appointment</Link> </button></p>
    <p>  <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' onClick={homedel}>Get a blood text at home</button></p>
   <p>   <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' ><Link to={loginn=="User-Login"?"/login":"/home"}>Go to Home page</Link></button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' ><a target='_blank' href="https://www.lifelabs.com/patients/what-to-expect/">What to expect during your visit</a></button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' > <Link to="/my_result" >See my result</Link>  </button>
     </p>
  </div>
   <button className='bg-green-600 text-white  rounded-lg w-full h-8 text-lg bottom-0'><Link to={!cookie?"/login":"/logout"} >Login as Patient</Link></button>
      </motion.div>



      <motion.div initial={{x:"-100%"}} animate={{ x: "calc(0vw)" }} exit={{x:"0%"}} transition={{duration:'1'}}  className='w-2/5 max-[900px]:w-4/5 max-[550px]:w-full bg-green-100 hover:bg-green-200 rounded-lg pb-3 px-3 '>
      <p className='text-3xl font-bold hover:text-green-600 pt-4'>
      <Typewriter
                onInit={(typewriter) => {
                    typewriter
                        .typeString("Welcome to Lifemedlabs")
                        .pauseFor(100)
                        .deleteAll()
                        .typeString("I'm a Healthcare Provider")
                        .start();
                }}
            />
      </p>
 <p className='text-lg py-5'>LifeLabs is the largest provider of specialty laboratory testing services in Canada. Together with our partners, we provide national access to specialized clinical tests</p>
  <div className='grid grid-cols-2 max-[500px]:grid-cols-1 items-start  min-h-[250px] pb-2 gap-3'>
  
       
    <p><button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600'><Link to="/terms-and-condition" >Terms & Services</Link></button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600'  ><Link to="/all_test" >Register a test</Link></button></p>
    <p>  <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' ><Link to="/about-us" >About Us</Link></button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' > <Link to="/our-services" >Our Services </Link> </button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' >  <Link to="/doctor_report">See report</Link> </button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' >  <Link to="/contact-us" >Contact authority</Link> </button></p>
     <p> <button className= 'bg-red-500 px-3 rounded-lg h-8 text-white hover:bg-red-600' >  <Link to="/contact-us" >Report authority</Link> </button></p>
  
  </div>
   <button className='bg-green-600 text-white rounded-lg w-full h-8 text-lg bottom-0'><Link to={!cookie?"/login":"/logout"} >Login as HealthCare Provider</Link></button>


      </motion.div>
    </div>

   <div className='flex justify-center py-4 '>
    <div className='w-11/12 bg-slate-300 pt-3 rounded-lg px-3'>
    <div className='text-3xl font-bold' >Why LifeMedLabs....</div>
    <div  ref={refi} className='  grid grid-cols-3 max-[850px]:grid-cols-2  justify-center pb-3  min-h-[200px]'>
      <motion.div drag dragConstraints={refi} className='flex  gap-3 items-center pt-4  px-2  '>
        <img src={likee} className='w-16' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>50mn</p>
          <p className=''>Sample Collected</p>
        </div>
      </motion.div>

     
      <motion.div drag dragConstraints={refi} className='flex gap-3 items-center pt-4 px-2  '>
        <img src={check} className='w-16' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>3+ city</p>
          <p className=''>Home Collection</p>
        </div>
      </motion.div>


      <motion.div drag dragConstraints={refi} className='flex gap-3 items-center  pt-4 px-2  '>
        <img src={homee} className='w-16' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>2 <span className='text-sm'>& more coming</span> </p>
          <p className=''>Labs</p>
        </div>
      </motion.div>


      <motion.div drag dragConstraints={refi} className='flex gap-3 items-center  pt-4 px-2  '>
        <img src={loginnop} className='w-16' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>1 mn</p>
          <p className=''>Total No. of Customer</p>
        </div>
      </motion.div>



      <motion.div drag dragConstraints={refi} className='flex gap-3 items-center  pt-4 px-2  '>
        <img src={circlee} className='w-16' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>10+</p>
          <p className=''>Service Center</p>
        </div>
      </motion.div>


      <motion.div drag dragConstraints={refi} className='flex gap-3 items-center pt-4 px-2  '>
        <img src={circlee2} className='w-16' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>2000+</p>
          <p className=''>Total No. of Test & Panels</p>
        </div>
      </motion.div>


   
        
    </div>
    </div>
   </div>

   <div className='flex justify-center py-4 '>
    <div className='w-11/12 bg-slate-300 pt-3 rounded-lg px-3'>
    <div className='text-3xl font-bold'>Quality...</div>
    <div className='  grid grid-cols-3 max-[1050px]:grid-cols-2 max-[730px]:grid-cols-1 h-auto pb-4'>
      <div className='flex w-80 gap-3 items-center pt-4  px-2  '>
        <img src={homee} className='w-24 hover:w-24 tens' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>600+</p>
          <p className=''>instruments used for real time QC monitoring</p>
        </div>
      </div>

     
      <div className='flex gap-3  items-center w-80 pt-4 px-2  '>
        <img src={check} className='w-16 hover:w-24 tens' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>50+</p>
          <p className=''>Quality Checks & Processes on Every Sample</p>
        </div>
      </div>


      <div className='flex gap-3 items-center w-80 pt-4 px-2  '>
        <img src={likee} className='w-16 hover:w-24 tens' alt="" />
        <div>
          <p className='text-2xl font-bold text-green-900 hover:text-white'>15+</p>
          <p className=''>Quality indicator monitored on daily basis</p>
        </div>
      </div>  
    </div>
    </div> 
   </div>
   <hr className='bg-gray-200 rounded-lg h-1' />
   <div className='flex  justify-center py-3'>
   <div className='w-4/5 flex flex-col items-center gap-3'>
   <p className='font-semibold text-lg'>
    For Acknowledgement
    </p>
    <p className='text-center'>
    At LifeMedLab, we care about people's health and are committed to empowering a healthier you. We humbly acknowledge that our company conducts its operations across the vast and diverse lands of what is now called India, home to the traditional territories of First Nations, Inuit, and Métis Peoples, each with their distinct cultures, languages, and histories. We are mindful of their unique rights and perspectives, actively seeking engagement and partnership, and striving to build sustainable relationships. Our vision of a more inclusive and equitable future guides us in providing caring, efficient, reliable, and high-quality services, honoring the contributions of Indigenous cultures to India's tapestry. 
    </p>
   </div>
   </div>
   <hr className='bg-gray-200 rounded-lg h-1' />
      
   </div>
  </>
  
  )
}

export default App
