import React from 'react'
import { CircleX } from 'lucide-react';
import Pop from '../../item/pop.jpg'
import P2 from '../../item/p2.jpg'
import { useRef,useEffect } from 'react';
import { Routes } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { motion,useScroll } from "framer-motion"
const popup = ({onclose}) => {

    const popu = useRef();
    const pop=(e)=>{
        if(popu.current===e.target){
            onclose();
        }
    }
    useEffect(() => {
        window.scrollTo(0,0);
      }, [])
      
  return (
    <div ref={popu} onClick={pop} className='fixed inset-0 bg-slate-900 bg-opacity-50 backdrop-blur-sm min-h-screen flex flex-col items-center justify-center z-50 '>
       
        <motion.div drag dragConstraints={popu}  className='w-4/6 max-[550px]:w-full max-[1000px]:w-5/6'>
        <p className='underline text-white'>drag to see magic</p>
        <div className='flex w-full justify-end hover:invert'><button onClick={onclose}><CircleX /></button> </div>
     <div className='flex w-full justify-center  gap-3'>
       
        <motion.div  initial={{y:"-100%"}} animate={{y:"0%"}} transition={{duration:'0.5'}} className='w-2/6 max-[1000px]:w-3/6 max-[650px]:hidden'>
            <img src={Pop} className='rounded-xl  min-h-[490px] h-full  '  alt="" />
        </motion.div>

        <motion.div initial={{y:"100%"}} animate={{y:"0%"}} transition={{duration:'0.5'}}  className='w-3/6 text-white max-[1000px]:w-4/6 max-[650px]:w-11/12'>
          <div  style={{backgroundImage:`url("${P2}")`}} className='flex flex-col gap-4 min-h-[500px]  rounded-lg py-4' >
         <div className='flex justify-center'>
         <p className='relative text-white text-2xl font-semibold '>Sign up Now  </p>
         </div>
         <div className='flex flex-col justify-center items-center text-xl'>
            <p>
                Get upto 20% off on your first Test
            </p>
            <p>
                Enter your Email to get your 20% off code
            </p>
            <p>
                be first to Know about more offers
            </p>
         </div>
         <div className=' flex justify-center'>
            <input type="text" className='placeholder-black text-black rounded-lg px-3 h-7 w-4/5' placeholder='Enter Email' />
         </div>
        <div className='flex flex-col justify-center items-center gap-5 py-2'>
        <button className='bg-green-800 rounded-lg w-24 h-10' >
            Get now
         </button>
         <button className='underline text-black hover:text-white hover:bg-green-800 rounded-lg w-24 h-10' onClick={onclose} >
            No Thanks
         </button>
        </div>
         <div className='flex flex-col justify-center gap-3 py-3 items-center'>
            <p className='text-sm w-4/5'>Don't have an account?</p>
            <button className='bg-green-600 w-4/5 h-8 rounded-xl hover:bg-green-800'> <Link to='/signup'>Sign Up</Link> </button>
         </div>
         <div className='flex items-center justify-center'>
          
          <div className='flex gap-5 w-4/5'>
          <p>Already have account</p><span className='bg-green-600 hover:bg-green-800 px-3 rounded-xl py-1 hover:cursor-pointer'> <Link to='/login'>Login here</Link> </span>
          </div>

         </div>
          </div>
        </motion.div>
     </div>
        </motion.div>
    </div>
  )
}
 
export default popup
