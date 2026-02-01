import React from 'react'
import { Link,useNavigate } from 'react-router-dom'
import back_img from "../../item/form_page.png"
import back_img2 from "../../item/bg_f.jpg"
import { interpolate } from 'framer-motion'
import { useState,useEffect,useRef } from 'react'
import { getcookies,setcookie,setsigncookie,deletecookies } from '../../../cookie_utilites'
import { motion } from "framer-motion"

const Form_detail = () => {

  const [name, setname] = useState('');
  const [email, setemail] = useState('');
  const [phone, setphone] = useState('');
  const [address, setaddress] = useState('');
  const [city, setcity] = useState('');
  const [age, setage] = useState('');
  const [alternate_number, setalternate_number] = useState('none');
  const [new_password, setnew_password] = useState('');
  const navigate = useNavigate();
  const namee = useRef(null);
  const emaill = useRef(null);
  const passe = useRef(null);


   useEffect(() => {
      window.scrollTo(0,0);
   }, []);
   useEffect(() => {
    const cookie=getcookies('sign');

   if(cookie){
     namee.current.value=cookie.name;
     setname(cookie.name);
     emaill.current.value=cookie.email;
     setemail(cookie.email);
     passe.current.value=cookie.pass;
     setnew_password(cookie.pass);
   }
   }, []);

   const handlename=(item)=>{
      setname(item.target.value);
   }
   const handleemail=(item)=>{
    setemail(item.target.value);
   }
   const handloass=(item)=>{
    setnew_password(item.target.value);
   }
   const handlecity=(item)=>{
    setcity(item.target.value);
   }
   const handleage=(item)=>{
    setage(item.target.value);
   }
   const handlephone=(item)=>{
    setphone(item.target.value);
   }
   const handlephone_alternate=(item)=>{
    setalternate_number(item.target.value);
   }
   const handleadress=(item)=>{
    
    setaddress(item.target.value);
   }
    
   const handlesubmit=async()=>{

    if(name.length<=3){
        alert("Name is too short");
    }
  else{
    let arr={
      name:name,
      email:email,
      city:city,
      phone_number:phone,
      address:address,
      age:age,
      alternate_number:alternate_number,
      password:new_password,
     }
    
      let res= await fetch("http://localhost:3000/signup",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...arr,new_password})});
      setcookie(arr);
      deletecookies('sign');
      navigate('/home');
  }
    
   }
   const refo = useRef(null);
  

   

   








  return (
    <div className=' bg-contain' ref={refo} style={{backgroundImage:`url(${back_img2})`}}>
          <div className='py-5 px-10 max-[600px]:px-2'>
           
                <motion.fieldset drag dragConstraints={refo} initial={{y:"100%"}} animate={{y:"0"}} transition={{duration:"1"}} className='border-2 border-black w-full backdrop-blur-sm py-5 px-5 rounded-lg' >
                    <legend className='text-center text-2xl font-semibold hover:underline'>Fill the form details</legend>
                    <p className='flex items-center gap-3 text-black underline py-3'>
                  <span>*</span>Drag anywhere to see magic
                    </p>
                    <motion.div className='  grid grid-cols-4 gap-6 max-[600px]:gap-2 pt-3 max-[1200px]:grid-cols-2 max-[700px]:grid-cols-1'>
                     
                     <label for="pp" className='text-xl font-semibold font-sans'>Name *</label>
                     <motion.input  initial={{x:"200%"}} animate={{x:"0"}} transition={{duration:"1"}} type="text" name='pp' className='w-4/5 max-[850px]:w-full rounded-xl px-3 outline-none h-8' placeholder='Enter Your Name Here...' onChange={handlename} ref={namee} required />
                     
                     
                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Email id *</label>
                     <motion.input  initial={{x:"-200%"}} animate={{x:"0"}} transition={{duration:"1"}} type="email" className='w-4/5 rounded-xl max-[850px]:w-full px-3 h-8' placeholder='Enter Your Email id Here...'onChange={handleemail} ref={emaill}  required/>
                     
                     
                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Age</label>
                     <motion.input  initial={{x:"200%"}} animate={{x:"0"}}  transition={{duration:"1"}} type="number" className='w-4/5 rounded-xl max-[850px]:w-full  px-3 h-8' placeholder='Enter Your Age Here...' onChange={handleage}  />
                     
                     
                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Phone Number *</label>
                     <motion.input  initial={{x:"-200%"}} animate={{x:"0"}} transition={{duration:"1"}}  type="number" className='w-4/5 rounded-xl max-[850px]:w-full px-3 h-8' placeholder='Enter Your phone number Here...' onChange={handlephone} required />


                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Alternate Phone Number</label>
                     <motion.input  initial={{x:"200%"}} animate={{x:"0"}}  transition={{duration:"1"}} type="number" className='w-4/5 rounded-xl max-[850px]:w-full px-3 h-8' placeholder='Enter Your phone number Here...'onChange={handlephone_alternate} />
                     
                     
                     <label htmlFor="name" className='text-xl font-semibold font-sans'>City *</label>
                     <motion.input  initial={{x:"-200%"}} animate={{x:"0"}} transition={{duration:"1"}}  type="text" className='w-4/5 rounded-xl max-[850px]:w-full px-3 h-8' placeholder='Enter Your City Here...' onChange={handlecity}  required />
                     
                     
                     
                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Change password *</label>
                     <motion.input  initial={{x:"200%"}} animate={{x:"0"}}  transition={{duration:"1"}} type="password" className='w-4/5 rounded-xl max-[850px]:w-full px-3 h-8' placeholder='Enter Your Name Here...' onChange={handloass} ref={passe}   required />

                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Need assistance</label>
                     <Link to="/contact-us" className='underline text-blue-500 max-[850px]:w-full text-xl h-8'>Click here to Contact us</Link>
                     
                     
                     <label htmlFor="name" className='text-xl font-semibold font-sans'>Adress *</label>
                     <motion.textarea  initial={{x:"200%"}} animate={{x:"0"}}  transition={{duration:"1"}} type="text" className='w-4/5 rounded-xl px-3 max-[850px]:w-full min-h-20' placeholder='You Can Enter your Detail Adress Here...' onChange={handleadress}   required />
                    
                    </motion.div>
                    <div className='text-center pt-5'>
                        <button className='bg-blue-500 hover:bg-blue-600 text-white rounded-xl py-1 w-1/5 max-[900px]:w-2/5 max-[900px]:text-xl text-2xl'  onClick={handlesubmit}>
                            Submit
                        </button>
                    </div>
                </motion.fieldset>
          
          </div>
    </div>
  )
}

export default Form_detail
