import React from 'react'
import { useState ,useEffect} from 'react';
import test from "../../item/test.gif"
import ReCAPTCHA from "react-google-recaptcha";
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import {Sitekey} from "../../../secret";
const my_result = () => {

    const [id, setid] = useState('');
    const [pass, setpass] = useState('');
    const [arr, setarr] = useState({})
    const idd=(e)=>{
      setid(e.target.value);
      const array={
        id:id,
        vid:pass
      }
      setarr(array)
    }
    useEffect(() => {
      window.scrollTo(0,0);
    }, [])
    
    const pas=(e)=>{
      setpass(e.target.value); 
      const array={
        id:id,
        vid:pass
      }
      setarr(array)
    }
    
    const [capt, setcapt] = useState(false)
    const onChange=(value)=>{
        if(value){
         setcapt(true)
        }
        else{
            setcapt(false)
        }
    }
    const navigate = useNavigate();
    const data_tranfer=()=>{
      navigate("/my_detail",{state:{id:arr}});
    }

  return (
    <div className=''>
         
   <div className='grid grid-cols-2  px-2 py-7 rounded-lg max-[700px]:grid-cols-1 bg-gray-300 gap-5'>

    <div className='flex justify-end max-[700px]:justify-center'>
    <div className='w-8/12 max-[1100px]:w-9/12 max-[1000px]:w-11/12 max-w-[700px] rounded-lg py-3 px-3 text-white text-lg flex flex-col gap-3  bg-slate-400'>
       <p className='font-bold hover:text-slate-200  text-2xl hover:cursor-pointer'>View All Your Test Report</p>
       <p>
        <div className='flex items-center justify-center'>
        <img src={test} className='w-24' alt="" />
        </div>
       </p>
       <p className=''>Enter Lab / Visit ID
       </p>
       <input type="text" name="" placeholder='Enter Lab / Visit ID'onChange={idd} className='w-full rounded-lg px-3 text-slate-800' id="" />
       <p>Enter Email id</p>
       <input type="email" name="" onChange={pas}  className='w-full rounded-lg px-3 text-slate-800' placeholder='@gmail.com' />
       <p  className='text-black text-xl font-semibold'>
        Captcha
       </p>
       <p>
       <ReCAPTCHA
    sitekey={Sitekey}
    onChange={onChange}
  />
       </p>
     <div className=''>
     <button className='bg-green-500 w-full rounded-lg disabled h-9 ' onClick={data_tranfer} disabled={!capt}> <Link to="/my_detail">Submit</Link> </button>
     </div>


    </div>
    </div>

    <div className=' max-[700px]:hidden'>
        <img  src="https://medlineplus.gov/images/LaboratoryTests_share.jpg" className='rounded-lg w-10/12 max-w-[700px] h-full' alt="" />
    </div>
   </div>

    </div>
  )
}

export default my_result
