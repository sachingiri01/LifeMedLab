import React from 'react'
import logo from '../../item/nrrrt.png'
import Search from "../../item/search.svg"
import offer from "../../item/offer.png"
import face from "../../item/check.gif"
import f1 from "../../item/family1.jpg";
import f2 from "../../item/family2.jpg";
import f3 from "../../item/family3.webp";
import arrow from "../../item/arrow.gif";
import testi from "../../item/down_blood_test.jpeg";
import a from "../../item/down_doc.png";
import b from "../../item/down_xray.png";
import c from "../../item/down_test.png";
import swip from "../../item/swip.gif"
import { useRef,useState ,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import heart from "../../item/wired-outline-1249-heart-beat.gif"
import injection from "../../item/wired-outline-428-injection.gif"
import mask from "../../item/po.gif"
import bookmark from "../../item/wired-outline-400-bookmark.gif"
import { useLocation } from 'react-router-dom'
import { Link } from 'react-router-dom'
import {getcookies} from "../../../cookie_utilites";
import { motion,useScroll } from "framer-motion"
import Navbar from './other_navbar'
const home = () => {
    const display = useRef(null);
    const [index, setindex] = useState(0);
    const [login_name, setlogin_name] = useState('Login here')
    const [animate, setanimate] = useState(true)
    const nevigate=useNavigate();
  
    useEffect(() => {
      const cookie = getcookies('User');
    
      if (cookie) {
          setlogin_name(cookie.name);
      }
  }, []);
  useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
   
    let horizontal=[
      { 
        "one":"Book",
        "two":"Lab Test",
        "three":testi

      },
      { 
        "one":"Popular",
        "two":"HealthChecks",
        "three":a

      },
      { 
        "one":"X-Rays",
        "two":"Scan & MRI",
        "three":b

      },
      { 
        "one":"Check",
        "two":"Your result",
        "three":c

      },
      { 
        "one":"Test",
        "two":"Diabetes",
        "three":testi

      },
      { 
        "one":"X-Rays",
        "two":"Scan & MRI",
        "three":c

      },
      { 
        "one":"Book",
        "two":"Lab Test",
        "three":testi

      }
     
    ]
    const blocks=(item)=>{
        return <>
         <div className='px-4'>
         <div className='bg-green-400 hover:bg-green-500 flex gap-2 py-4 px-3 rounded-xl w-[300px] h-[180px] justify-between'>
            <div className='flex flex-col items-center
            justify-center'>
              <p className='font-mono text-xl font-semibold'>
                {item.one }
              </p>
              <p className='font-mono text-xl pb-2 font-semibold'>
                {item.two}
              </p>
              <img src={arrow} className='w-8 hover:cursor-pointer  invert bg-white rounded-full' alt="" />
            </div>
            <div>
              <img src={item.three} className='bg-white w-36 rounded-lg' alt="" />
            </div>
          </div>
         </div>
        </>
    }


    
    const arr = [
        {
          title: "Family Health Check-up for 999",
          description: "Get a comprehensive family health check-up package for just 999. Ensure the well-being of your loved ones with our extensive range of tests.",
          link: f1,
          btn: "Show More About Family Check-up"
        },
        {
          title: "Senior Citizen Health Pack",
          description: "LifrMedLab offers a specialized health pack for senior citizens, designed to monitor and maintain their health with accurate and timely results.",
          link: f2,
          btn: "Apply for Senior Citizen Pack"
        },
        {
          title: "Diabetes Testing Services",
          description: "LifrMedLab provides innovative diagnostic services for diabetes. Our comprehensive testing solutions support healthcare professionals with accurate and timely results.",
          link: f3,
          btn: "Apply for Diabetes Test"
        }
      ];
      const neg=()=>{
        nevigate('/form')
      }
      const home=()=>{
        nevigate('/')
      }

    useEffect(() => {
      const interval=setInterval(() => {
        // console.log(index);
         setindex(index=>((index+1)%arr.length));
      }, 4000);
    
      return () => {
        clearInterval(interval);
      }
    }, [])

    useEffect(() => {
        if (display.current) {
          display.current.style.backgroundImage = `url(${arr[index].link})`;
        }
      }, [index]);

    const set_thing=(index)=>{
        display.current.style.backgroundImage = `url(${arr[index].link})`;
        
    }
    const [scroll, setScroll] = useState(0);
const srcl = useRef(null)
const forward = () => {
  setScroll(scroll => (scroll + (1200 / horizontal.length)) % 1200);
   
  let scrollLeft = srcl.current.scrollLeft; // Correct way to access scrollLeft
 
srcl.current.scrollLeft = scrollLeft + (1200 / horizontal.length);
  
}
const backward = () => {
  let scrollLeft = srcl.current.scrollLeft; // Correct way to access scrollLeft
  
srcl.current.scrollLeft = scrollLeft - (1200 / horizontal.length);
  
} 

const location = useLocation();
useEffect(() => {
  
  const info=location.state;
  if(info) setlogin(info.id.name);
 

}, [location])
 const [loginn, setloginn] = useState("Login/Logout")
const setlogin=(data)=>{
  const arr=data.split(" ");
 setloginn(("Logined-as "+arr[0]));
}


const thiss = () => {

   let scrollLef= srcl.current.scrollLeft
};
const test = [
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
  "Nerve Conduction Studies (NCS)"
]; 
 const test_list=(item)=>{
      const handlethistest=(item)=>{
      // console.log(item);
      let h=item.replace(/\s/g,'');
     
      nevigate(`/your_search/${h}`,{state:{id:item}});
      }
       return<>
        <li className='flex items-center justify-around h-10 bg-red-200 rounded-xl'>
                   <div className='flex w-full gap-2 hover:cursor-pointer items-cente justify-center hover:text-green-600'>
                  <span className='min-w-56' onClick={()=>handlethistest(item)}>{item}</span>
                   <img src={bookmark} className='w-8 hover:bg-red-400 rounded-lg' alt="" />
                   </div>
                  </li>
       </>
 }
 

  return (
    <div className='flex  justify-center  py-5 '>
      <div className='w-11/12 flex flex-col gap-3 max-[500px]:w-full' >
        
       <Navbar/>
       
        <div className='h-[450px] bg-red-300 justify-center bg-contain rounded-lg items-center text-white p-5 ' ref={display}>
             <motion.div initial={{x:"150%"}} animate={{x:"0%"}} transition={{repeatType: "reverse", repeat: Infinity, duration: 4 }} className='w-2/5 max-[1100px]:w-3/5 max-[900px]:w-4/5 max-[750px]:w-11/12 text-black backdrop-blur-lg h-full rounded-lg justify-around text-black flex flex-col gap-4 items-center px-4 py-3'>
             <h2 className='text-3xl font-bold'>{arr[index].title}</h2>
          <p className='text-lg'>{arr[index].description}</p>
          <button className='mt-3  bg-green-500 text-black py-2 px-4 rounded-lg  hover:text-white' onClick={neg} >{arr[index].btn}</button>
             </motion.div>
        </div>


         <div className='flex px-2 w-full '>
          
          <div className='flex items-center  '>
            <img src={swip} alt="" className='w-14 cursor-pointer' onClick={backward}  />

          </div>
          <motion.div className='flex transition-transform duration-1000 ease-linear no-scrollbar delay-1000 overflow-x-auto hello py-3' onScroll={thiss} ref={srcl}>
            {
              horizontal.map((item)=>(blocks(item)))
            }
          </motion.div>

          <div className='flex gap-4 items-center'>
            <img src={swip} alt=""className='w-14 cursor-pointer' onClick={forward} />
          </div>
         </div>

         <div className='w-full grid grid-cols-3 max-[1000px]:grid-cols-2 max-[650px]:grid-cols-1 gap-3 min-h-[580px]  py-4 gap-1'>

          <div className='  bg-blue-50 rounded-xl py-3 flex flex-col gap-3'>



         <div className='flex flex-col items-center text-center gap-3'>
         <p className='text-2xl font-semibold text-blue-400'>
            Welcome!
          </p>
          <p className='text-blue-600'>
          Our clinic is a timely diagnosis, consultancy, in-patient care for adults and children, provision of emergency medical care in urgent conditions according to the European standards of diagnostics and treatment. Detection of diseases in the early stages is a guarantee of successful rehabilitation. Modern up-to-date equipment allows you to diagnosis and identify the risks accurately and timely.
          </p>
         </div>


           <hr />
           <div className='flex flex-col items-center text-center gap-3'>
            <p className='text-2xl font-semibold '>
            We are committed to excellent and complete patient care
            </p>
            <p>
            Regardless of who you are - manager, cook, politician, rocker, lawyer, pensioner, or bank employee, in our clinic, first of all you are a person, who needs help, and we guarantee you a care and warm attitude, that are constant values for our staff.
            </p>
           </div>

          </div>

          <div className=' flex flex-col rounded-xl bg-green-50 gap-4  py-3'>
           <div className='text-center'>
           <div className='flex w-5/6 justify-around items-center'>
              <img src={heart} className='w-20' alt="" />
              <p className='text-2xl font-serif text-green-600'>Medical 27/7</p>
            </div>
            <p className='text-green-500'>The main goal of LifeMedLab  has always been providing exceptional patient care 24 hours per day, 365 days a year.</p>

           </div>
           
           <div className='text-center'>
           <div className='flex w-5/6 justify-around items-center'>
              <img src={injection} className='w-20' alt="" />
              <p className='text-2xl font-serif text-green-600'>Advanced Test</p>
            </div>
            <p className='text-green-500'>At LifeMedLab, our advanced technology ensures precise testing for accurate results, benefiting healthcare providers and patients alike. We're dedicated to innovating medical diagnostics to improve healthcare outcomes significantly.</p>

           </div>

           <div className='text-center'>
           <div className='flex w-5/6 justify-around items-center'>
              <img src={mask} className='w-20' alt="" />
              <p className='text-2xl font-serif text-green-600'>Our Precaution</p>
            </div>
            <p className='text-green-500'>Precautions at LifeMedLab include stringent adherence to safety protocols, ensuring equipment maintenance, and maintaining strict quality control measures to uphold accuracy and reliability in testing.</p>

           </div>

          </div>

            <div className=' bg-red-50 rounded-xl overflow-y-scroll max-h-[580px] py-3 flex flex-col items-center'>
                <p className='text-2xl text-red-600 font-semibold pb-3' > Our Services</p>
                <ul className='w-full px-3 flex flex-col gap-2 '>
                {test.map((item) => {
                return test_list(item);
                  })}
                </ul>
           </div>
         </div>







      </div>

      
    </div>
  )
}

export default home
