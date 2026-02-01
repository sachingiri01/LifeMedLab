import React from 'react'
import cmut from "../../item/smut.jpg"
import cmut2 from "../../item/smut2.webp"
import cmut3 from "../../item/smut3.jpg"
import smut4 from "../../item/smut4.avif"
import { useEffect } from 'react'
const our_services = () => {

    useEffect(() => {
        window.scrollTo(0,0);
      }, [])
      
  return (
    <div  className='min-h-screen px-2 py-2 '>
    <div className='grid grid-cols-2 bg-slate-200 py-5 gap-3 max-[650px]:grid-cols-1 rounded-lg items-center text-center'>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full flex flex-col justify-evenly gap-4 '>
           <p className='text-4xl shadow-xl font-semibold  max-[800px]:text-3xl'>
           Comprehensive Blood Testing
            </p>
            <p className='text-xl'>LifeMedLabs offers an extensive range of blood tests to help monitor and maintain your health. Our services include routine Complete Blood Counts (CBCs), metabolic panels, lipid profiles, and specialized tests such as hormone levels and vitamin deficiencies. Accurate and timely results enable you and your healthcare provider to make informed decisions about your well-being.</p>
           </div>
        </div>
        <div className=' flex items-center justify-center'>
            <img src={cmut} className='w-4/5 rounded-lg shadow-lg' alt="" />
        </div>
    </div>

    <div className='grid grid-cols-2  bg-green-200 py-5 gap-3 max-[650px]:grid-cols-1 rounded-lg items-center text-center'>
       
        <div className=' flex items-center justify-center'>
            <img src={cmut2} className='w-3/5 rounded-lg shadow-lg' alt="" />
            
        </div>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full flex flex-col justify-evenly '>
           <p className='text-4xl shadow-xl max-[800px]:text-3xl'>
           Advanced Diagnostic Imaging
            </p>
            <p className='text-xl'>We provide state-of-the-art imaging services, including X-rays, MRIs, CT scans, and ultrasounds. Our cutting-edge equipment and skilled technicians ensure clear and detailed images, essential for accurate diagnosis and effective treatment planning. Trust LifeMedLabs for precise and reliable diagnostic imaging.</p>
           </div>
        </div>
    </div>






    <div className='grid grid-cols-2 bg-red-200 py-5 gap-3 max-[650px]:grid-cols-1 rounded-lg items-center text-center'>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full flex gap-5 flex-col justify-evenly '>
           <p className='text-4xl shadow-xl max-[800px]:text-3xl'>           
           Specialized Genetic Testing
            </p>
            <p className='text-xl'>LifeMedLabs specializes in genetic testing to help identify hereditary conditions and assess genetic risk factors. Our advanced tests, including carrier screening, pharmacogenomics, and predisposition testing, provide valuable information for personalized healthcare decisions and proactive health management.</p>
           </div>
        </div>
        <div className=' flex items-center justify-center'>
            <img src={cmut3} className='w-3/5 rounded-lg shadow-lg' alt="" />
        </div>
    </div>

    <div className='grid grid-cols-2  bg-green-200  py-5 gap-3 max-[650px]:grid-cols-1 rounded-lg items-center text-center'>
       
        <div className=' flex items-center justify-center'>
            <img src={smut4} className='w-3/5 rounded-lg shadow-lg' alt="" />
            
        </div>
        <div className='flex  h-full items-center justify-center '>
           <div className='w-4/5 h-full flex flex-col justify-evenly '>
           <p className='text-4xl shadow-xl max-[800px]:text-3xl'>
           Rapid Infectious Disease Testing
            </p>
            <p className='text-xl'>We offer quick and reliable testing for a wide range of infectious diseases, including COVID-19, influenza, strep throat, and more. Our rapid tests ensure you receive accurate results swiftly, allowing for immediate and appropriate medical response to protect your health and the health of those around you.</p>
           </div>
        </div>
    </div>



    </div>
  )
}

export default our_services
