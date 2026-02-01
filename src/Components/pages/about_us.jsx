import React from 'react'
import cmut from "../../item/cmut.jpg"
import cmut2 from "../../item/cmut2.avif"
import cmut3 from "../../item/cmut3.avif"
import { useEffect } from 'react'
const about_us = () => {

    useEffect(() => {
        window.scrollTo(0,0);
      }, [])
      
  return (
    <div  className='min-h-screen px-2 py-2 '>
    <div className='grid grid-cols-2 bg-slate-200 py-5 gap-3 max-[650px]:grid-cols-1  items-center text-center'>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full flex flex-col gap-3 justify-evenly '>
           <p className='text-4xl shadow-xl'>
                About US
            </p>
            <p className='text-xl'>Discover reliable and accurate medical lab testing with LifeMedLabs, your trusted partner in health diagnostics. Offering a comprehensive range of tests with swift results, we're committed to your well-being. Experience convenience and excellence in lab services at LifeMedLabs.</p>
           </div>
        </div>
        <div className=' flex items-center justify-center'>
            <img src={cmut} className='w-3/5 rounded-lg shadow-lg' alt="" />
        </div>
    </div>

    <div className='grid grid-cols-2  py-5 gap-3 max-[650px]:grid-cols-1  items-center text-center'>
       
        <div className=' flex items-center justify-center'>
            <img src={cmut2} className='w-3/5 rounded-lg shadow-lg' alt="" />
            
        </div>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full gap-4 flex flex-col justify-evenly '>
           <p className='text-4xl max-[800px]:text-3xl shadow-xl'>
           Our Mission: Empowering Healthier Communities
            </p>
            <p className='text-xl'>At LifeMedLabs, we believe in not just growing bigger, but growing better. By ensuring accurate and reliable lab results, we align our success with your health and well-being. Let's achieve better health together!

We are dedicated to advancing healthcare by providing precise and timely diagnostics that guide informed medical decisions. Our commitment to quality and innovation ensures you receive the best service possible.

Join us in our mission to improve lives through cutting-edge lab testing and exceptional customer care. With LifeMedLabs, you can trust in a partner who values your health as much as you do.</p>
           </div>
        </div>
    </div>






    <div className='grid grid-cols-2 bg-slate-200 py-5 gap-3 max-[650px]:grid-cols-1  items-center text-center'>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full flex gap-5 flex-col justify-evenly '>
           <p className='text-4xl max-[800px]:text-3xl  shadow-xl'>           
Our Story
            </p>
            <p className='text-xl'>Founded in 2024, LifeMedLabs delivers high-quality, reliable lab testing services with a commitment to excellence and innovation.</p>
            <p>Quickly expanding to multiple locations, we earn the trust of clients by providing precise diagnostics and exceptional customer care. Our advanced technologies and strict quality standards help healthcare providers and patients make informed decisions. </p>
            <p>Under dedicated leadership, LifeMedLabs thrives, continually growing to support healthier lives with dependable lab results.</p>
           </div>
        </div>
        <div className=' flex items-center justify-center'>
            <img src={cmut3} className='w-3/5 rounded-lg shadow-lg' alt="" />
        </div>
    </div>



    </div>
  )
}

export default about_us
