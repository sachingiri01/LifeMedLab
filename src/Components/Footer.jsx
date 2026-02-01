import React from 'react'
import facebook from '../item/face.svg';
import lindin from '../item/lindin.svg';
import insta from '../item/insta.svg';
import { Link } from 'react-router-dom';
import { getcookies } from "../../cookie_utilites";
import { useNavigate } from 'react-router-dom'
const Footer = () => {
    const nevigate = useNavigate();
    const handlepost=()=>{
        const cookie = getcookies("User");
        if(cookie){
          nevigate(`/posts/${cookie.name}`);
        }else{
          alert("you have to login first");
          nevigate('/login');
        }
      }

  return (
    <div>
        <div className='flex justify-around py-3 px-3'>
            <div>
                <p className='text-lg font-semibold hover:text-blue-500 cursor-pointer hover:underline'>Patients</p>
                <ul className='flex flex-col gap-1 py-2 underline'>
                    <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/terms-and-condition" >Terms & Services</Link></li>
                    <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/form">Preparing for a Test</Link></li>
                    <li className='hover:cursor-pointer hover:text-blue-500'> <Link to="/our-services" >Our Services</Link></li>
                    <li className='hover:cursor-pointer hover:text-blue-500'><li onClick={handlepost} >View posts </li> </li>
                    <li className='hover:cursor-pointer hover:text-blue-500' ><Link to="/contact-us" >Contact Our authoriy</Link></li>
                </ul>
            </div>

            <div>
                <p className='text-lg font-semibold hover:text-blue-500 cursor-pointer hover:underline'>News</p>
                <ul className='flex flex-col gap-1 py-2 underline'>
                    <li className='hover:cursor-pointer hover:text-blue-500' > <a href="https://www.ndtv.com/">Featured News</a> </li>
                    <li className='hover:cursor-pointer hover:text-blue-500'  ><Link to="/terms-and-condition" >Terms & Services</Link></li>
                    <li className='hover:cursor-pointer hover:text-blue-500' > <a href="https://www.medicalnewstoday.com/">Newsroom</a></li>
                    <li className='hover:cursor-pointer hover:text-blue-500' >Alerts</li>
                    <li className='hover:cursor-pointer hover:text-blue-500' ><Link to="/privacy-policy" >About Rules</Link></li>
                    <li className='hover:cursor-pointer hover:text-blue-500' > <a href="https://www.ndtv.com/">Today</a> </li>
                </ul>
            </div>
            <div>
                <p className='text-lg font-semibold hover:text-blue-500 cursor-pointer hover:underline'><Link to="/about-us" >About us</Link></p>
                <ul  className='flex flex-col gap-1 py-2 underline'>
                    <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/about-us" >About LifeMedlabs</Link></li>
                    <li className='hover:cursor-pointer hover:text-blue-500'>Current</li>
                    <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/all_test" >View Our Tests</Link></li>
                </ul>
            </div>
        </div>

       <div className='flex justify-around py-3 bg-green-700 item-center text-white'>
       <div className='flex max-[560px]:hidden px-4 items-center'>
            <ul className='flex gap-2 underline'>
                <li className='hover:cursor-pointer hover:text-blue-500'>CopyWrite @2024</li>
                <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/privacy-policy" >Privacy Policy</Link></li>
                <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/contact-us" >Contact us</Link></li>
                <li className='hover:cursor-pointer hover:text-blue-500'>Accessibility</li>
                <li className='hover:cursor-pointer hover:text-blue-500'><Link to="/terms-and-condition" >Terms & Services</Link></li>
            </ul>
        </div>
        <div className='flex gap-2 items-center text-lg  font-bold text-black'>
            <p>LifeMedLab</p>
            <p>Deals</p>
        </div>
    
        <div>
          <ul className='flex gap-3'>
            <li className=''>
                <img src={facebook} className='w-10 hover:cursor-pointer bg-white rounded-lg'  alt="" />

            </li>
            <li>
                <img src={insta} className='w-10 bg-white rounded-lg hover:cursor-pointer ' alt="" />
                
            </li>
            <li>
                <img src={lindin} className='w-10 hover:cursor-pointer bg-white rounded-xl' alt="" />
                
            </li>
          </ul>
        </div>
       </div>


    </div>
  )
}

export default Footer