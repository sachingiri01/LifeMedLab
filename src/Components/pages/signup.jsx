import React from 'react'
import final from "../../item/sign.webp"
import google from "../../item/1298745_google_brand_branding_logo_network_icon.png"
import linkd from "../../item/317750_linkedin_icon.png"
import fb from "../../item/5296499_fb_facebook_facebook logo_icon.png"
import twiter from "../../item/317720_social media_tweet_twitter_social_icon.png"
import github from "../../item/211904_social_github_icon.png"
import apple from "../../item/104490_apple_icon.png"
import { Link } from 'react-router-dom'
import { useState,useReducer,useRef,useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { setsigncookie } from '../../../cookie_utilites'




const signup = () => {
const varify = useRef(null)
const nevigate=useNavigate();
const [name, setname] = useState('');
const [pass, setpass] = useState('');
const [email, setemail] = useState('')

useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
const handlename=(e)=>{
     setname(e.target.value);
}
const handleemail=(e)=>{
    setemail(e.target.value);
}
const handlepass=(e)=>{
    setpass(e.target.value);
    // console.log(e.target.value);
}
const handlesign =async()=>{
 
    if(name.length<3){
        alert("Name is too short");
    }
   
   else if(pass.length>0 && email.length>0){
        if(pass!=varify.current.value){
           alert("password does not match");
        }
        else{
            alert("please fill form now");
            let arr={
                name:name,
                password:pass,
                email:email
            }
            setsigncookie(name,pass,email,600);
            setname("");
            setpass('');
            setemail('');
            varify.current.value='';
         
             nevigate("/sign-up-form");
        }
    }

}


  return (
    <div className='w-full  flex flex-col justify-center bg-contain items-center text-center py-4 bg-white' style={{backgroundImage:`url("${final}")`}}>
      <div className='w-2/6 max-[1000px]:w-3/6 max-[800px]:w-4/6 max-[550px]:w-11/12 flex flex-col gap-4 text-black backdrop-blur-md py-5 rounded-lg'>
        <div className='py-3'>
            <p className='text-4xl font-semibold  '>Sign up</p>
        </div>
        <div>
            <input type="text" name="" className='w-4/5 px-2 bg-green-500 h-8 rounded-lg text-white placeholder-white' placeholder='Enter Name'  onChange={handlename} required />
        </div>
        <div>
            <input type="email" name="" className='w-4/5 px-2 bg-green-500 h-8 rounded-lg text-white placeholder-white' placeholder='Enter Email'  onChange={handleemail} required />
        </div>
        <div>
            <input type="password" name="" className='w-4/5 px-2 bg-green-500 h-8 rounded-lg text-white placeholder-white' placeholder='Enter password'  onChange={handlepass} required />
        </div>
        <div>
          <input type="password" name="" className='w-4/5 px-2 bg-green-500 h-8 rounded-lg text-white placeholder-white' placeholder='Varify password'  ref={varify} required />
        </div>
       <div>
        <button className='bg-white hover:bg-green-600  px-4 h-8 rounded-xl hover:text-white ' onClick={handlesign}>Sign up</button>
       </div>
       <div>
        <p>Already have an account? <span className='text-green-700 font-semibold hover:cursor-pointer'><Link to="/login">Login</Link></span> </p>
       </div>
       <div>
        <div className='w-full flex flex-col items-center gap-2'>
        <div className='bg-white flex text-black gap-4 w-4/5 pl-5 items-center  hover:text-white hover:cursor-pointer text-xl rounded-lg h-10 hover:bg-green-500'>
                <img src={google} width="35" className=' ' /> Signup With Google
                </div>
                <div className='bg-white flex text-black gap-4 w-4/5 pl-5 hover:text-white hover:cursor-pointer items-center  text-xl rounded-lg h-10  hover:bg-green-500'>
                <img src={fb} width="35" className='hover:coursor-pointer ' /> Signup With Facebook
                </div>
                
                
                <div className='bg-white flex text-black w-4/5 gap-4 pl-5 items-center hover:text-white hover:cursor-pointer  text-xl rounded-lg h-10  hover:bg-green-500'>
                <img src={twiter} width="35" className='hover:coursor-pointer ' /> Signup With Twitter
                </div>
                
        </div>
       </div>
      </div>
    </div>
  )
}

export default signup
