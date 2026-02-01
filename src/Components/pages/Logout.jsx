import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useState,useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import {deletecookies} from "../../../cookie_utilites";
const Logout = () => {
    const location =useLocation();
    const nevigate=useNavigate();
    const handlelogout=()=>{
       
        let confo = confirm("Do you want to log out?");
        if(confo){
          deletecookies('User');
          nevigate('/')
        }
        
    }
    useEffect(() => {
      window.scrollTo(0,0);
    }, [])
    
  return (
    <div className='min-h-[450px] flex items-center justify-center bg-green-200'>
       <div className='text-3xl hover:text-white flex items-center justify-center '>
       <span className='hover:cursor-pointer py-2 hover:bg-green-600 px-3 rounded-xl ' onClick={handlelogout} >Logout</span>
       </div>
    </div>

  )
}

export default Logout   