import React from 'react'
import { useEffect,useReducer,useRef,useState } from 'react'
import five from "../../item/lab_t.png"
import one from "../../item/3.jpg"
import two from "../../item/3.jpg"
import three from "../../item/5.png"
import four from "../../item/lab_test.webp"
import f2 from "../../item/f2.avif"
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import google from "../../item/1298745_google_brand_branding_logo_network_icon.png"
import linkd from "../../item/317750_linkedin_icon.png"
import fb from "../../item/5296499_fb_facebook_facebook logo_icon.png"
import twiter from "../../item/317720_social media_tweet_twitter_social_icon.png"
import {setcookie,getcookies,deletecookies} from "../../../cookie_utilites";
import { motion, useScroll } from "framer-motion"

const login = () => {



const refo = useRef(null)
const arr=[one,two,three,four,five];
const [index, setindex] = useState(0);
const [checkbox, setcheckbox] = useState(false);
const navigate = useNavigate();

 useEffect(() => {
    const interval=setInterval(() => {
           
           setindex(index=>((index+1)% arr.length));
          }, 1000);
    
   return () => {
    clearInterval(interval);
   }
 }, [])


 useEffect(() => {
    if (refo.current) {
      refo.current.style.backgroundImage = `url(${arr[index]})`;
    }
  }, [index, arr]);
 const [name, setname] = useState('');
 const [pass, setpass] = useState('');
 const handlename=(e)=>{
     
      let a=e.target.value;

      setname(a);
 }
  useEffect(() => {
    let c=getcookies("sign");
    if(c){
    setname(c.name);
    setpass(c.pass);
    }
    deletecookies("sign");
    
 
  
  }, [])
  useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
  

 const handlepass=(e)=>{
  
    let a=e.target.value;
    setpass(a);

}

const handlecheck=async()=>{

       let res= await fetch(`http://localhost:3000/login?username=${name}&pass=${pass}`)
       let can_login= await res.json();
     
       if(can_login){
        let time=600;
        if(checkbox) time=(86400);
 
       setcookie(can_login);
       if(getcookies('sign')) deletecookies('sign');
        navigate("/home");
       }
       else{
        alert("detail doest not matched")
       }
} 
const handlecheckbox=()=>{
  setcheckbox(!checkbox);
}   

  return (
    <div className=' grid grid-cols-2  max-[800px]:grid-cols-1  text-center items-center justify-center bg-contain bg-repeat-x my-5  bg-slate-500  '  ref={refo} >
       
       <motion.div  initial={{x:"-100%"}} animate={{x:"0%"}} transition={{duration:'0.5'}} className='w-4/5  rounded-lg max-[800px]:hidden py-8 flex px-4 justify-end'>
             <img src={f2} className='min-h-[650px] rounded-lg bg-transparent' alt="" />
       </motion.div>
       <motion.div initial={{x:"100%"}} animate={{x:"0%"}} transition={{duration:'0.5'}}  className='flex flex-col  items-center justify-center '>
       <div className=' flex flex-col w-4/5 max-[600px]:w-full px-1 bg-white/30 backdrop-blur-md  my-8 rounded-lg'>
     
      <div className='flex flex-col  py-4 gap-5 max-[600px]:gap-2 justify-center items-center'>
       <div className='flex justify-center  text-3xl font-bold'> <p>Login</p></div>
       <div className=' flex flex-col gap-2 my-5 w-4/5 h-14'> <input type="text" className='bg-transparent text-xl text-gray-900  placeholder-black outline-none' onChange={handlename} name="" placeholder="Username" value={name} required  />
       <hr className='bg-black border border-black' /></div>
       <div className='w-4/5 h-14 flex flex-col gap-2'> <input type="text" className='bg-transparent text-xl text-gray-900 placeholder-black border-none outline-none' onChange={handlepass} name="" placeholder="password" value={pass} required  />
       <hr className='bg-black border border-black' /></div>
        <div className='flex flex-col w-4/5 gap-10'>
      <div className='flex justify-evenly'>
       <div className='flex items-center text-center gap-1'><p className='text-green-400 underline'>Remember me for day</p><input type="checkbox" name="remember" className='rounded-xl w-5 bg-green-500' onChange={handlecheckbox}   /></div>
      <p className='font-medium text-green-600 hover:cursor-pointer'>Forgot password?</p>
      </div>
        <button className='w-full bg-green-400 hover:bg-green-700 bg-transparent h-10 text-xl hover:cursor-pointer rounded-xl' onClick={handlecheck} >Login</button> 
        </div>
        <div className='w-4/5 flex flex-col items-center py-5 gap-5 max-[600px]:hidden'><p className='font-bold text-xl text-white '>Or</p>
       <div className='w-full'> <button className='h-12 text-lg font-serif bg-green-700 px-10 rounded-xl text-white hover:bg-green-800'  > <Link to="/signup" >Sign up</Link></button></div></div>
         <div className='w-4/5 flex flex-col gap-5'>
           <p className='text-xl text-white '>Login with </p>
            <div className='text-white flex gap-5 w-full'>

                <div className='bg-white  px-2 py-1    text-xl rounded-lg  hover:bg-green-600'>
                <img src={google}  className='w-10 ' /> 
                </div>
                <div className='bg-white  px-2 py-1 items-center  text-xl rounded-lg  hover:bg-green-600'>
                <img src={fb}  className='w-10 ' />
                </div>
              
                <div className='bg-white flex px-2 py-1    text-xl rounded-lg  hover:bg-green-600'>
                <img src={linkd}  className='w-10 ' /> 
                </div>
                <div className='bg-white  px-2 py-1  text-xl rounded-lg hover:bg-green-600'>
                <img src={twiter}   className='w-10 ' />
                </div>
               
          
        
     </div>
         </div>
       </div>
      </div>
       </motion.div>
    </div>
  )
}

export default login
