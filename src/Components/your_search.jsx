import React, { useLayoutEffect } from 'react'
import { useLocation ,useNavigate,useParams,Link} from 'react-router-dom';
import {medicalLabTests} from "./test_data/data"

const your_search = () => {
  
    const params=useParams();
    const location =useLocation();
    const info=location.state;
    const detail=medicalLabTests.find((item)=>{
         
            return info.id==item.name;
    })
    const nevigate=useNavigate();
    const dash=()=>{
        nevigate('/form',{state:{id:info.id}})
    }
    // console.log(params.name);
    
  return (
    <div className='min-h-[500px] py-3 px-3 flex bg-green-300 items-center justify-center w-full'>
        <div className='bg-green-500 min-h-[460px]  max-[950px]:w-5/6 max-[600px]:w-full rounded-lg font-serif flex flex-col gap-4 text-center items-center w-3/6 text-white py-2 px-3'>
               <p className='text-3xl font-bold underline hover:cursor-pointer max-[700px]:text-2xl hover:text-slate-300'>
                 {detail.heading}
               </p>
              <div className='flex w-full'>
              <p className='text-black text-xl font-semibold'>
                Description
               </p>
              </div>
               <p className='text-lg'>
                {detail.description}
               </p>
               <div className='flex w-4/6 justify-around '>
                <p className='bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700 hover:cursor-pointer font-bold'>
                    {detail.price}
                </p>
              
                   <button className='bg-red-600 px-3 py-1 rounded-lg hover:bg-red-700 hover:cursor-pointer font-bold'  onClick={dash}>
                   {detail.button}
                   </button>
                

               </div>
               <p className='hover:underline text-lg'>
                <a  target="_blank" href={detail.wikipediaLink}>Learn More about {detail.heading}</a>
               </p>
        </div>
     
    </div>
  )
}

export default your_search
