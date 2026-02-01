import React from 'react'
import { useNavigate,Link } from 'react-router-dom'
import { useEffect,useState } from 'react'
import logo from "../../item/nrrrt.png" 
import Search from "../../item/search.svg"
import offer from "../../item/offer.png"
import face from "../../item/check.gif"
import { getcookies } from "../../../cookie_utilites";

const other_navbar = () => {
   
  const nevigate=useNavigate();
    const home=()=>{
        nevigate('/')
      }
      useEffect(() => {
        const cookie = getcookies("User");
        if (cookie) {
            setname(cookie.name);
        }
      }, []);
    
    const [name, setname] = useState("User-login");
    
  return (
    <>
      <div className='py-4 flex flex-col  bg-slate-200 h-20 rounded-xl'>
        <nav className='flex justify-between max-[900px]:justify-evenly  px-3 rounded-lg'>
            <div className='flex items-center'>
                <img src={logo} className='w-2/5 max-[600px]:hidden rounded-lg hover:cursor-pointer'onClick={home}   alt="" />
            </div>
            <div className=''>
              <div className='flex gap-1 h-10 bg-white rounded-xl py-1'>
                <img src={Search} className='' alt="" />
                <input type="text" className='px-2 rounded-lg outline-none w-5/5 ' placeholder='Lab test,Scans & Health checkup package' />
              </div>
            </div>
            <div className='flex gap-3 h-10'>
                <select name="" className='bg-transparent hover:bg-slate-300 rounded-lg px-2 max-[1000px]:hidden' id="">
                    <option value="">Health Services</option>
                </select>
                <div className='flex items-center max-[1150px]:hidden bg-slate-500 text-white rounded-lg px-2 py-2 '>
                    <img src={offer} className='w-8' alt="" />
                    <p>Offers</p>
                </div>
                <div className='flex items-center px-2 hover:bg-slate-400 rounded-lg hover:text-white '>
                    <img src={face} className='h-8' alt="" />
                    <p className='hover:text-green-500 hover:cursor-pointer'><Link to="/logout">{name}</Link> </p>
                </div>
            </div>
         </nav>
        </div>
       
    </>
  )
}

export default other_navbar
