import React from 'react'
import { useEffect } from 'react'
const privacy = () => {

  useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
  return (
    <div className='min-h-screen px-3'>
    <div className='h-[300px] bg-green-200 shadow-lg flex flex-col justify-evenly text-center items-center '>
      <span className='shadow-lg text-5xl font-serif font-semibold'>Privacy Policy</span>
      <p className='w-3/5 text-slate-500'>LifeMedLab ("we", "us", "our") is committed to protecting the privacy of our users ("you", "your"). This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website [ <a href="/" className='text-green-500 hover:underline'>www.lifemedlabs.com</a> ] and use our services. By using our services, you agree to the collection and use of information in accordance with this policy.</p>
    </div>
   <div className='py-3 my-5 px-3 shadow-xl rounded-xl border-2 border-gray-500'>
    <ul>
        


    <li className=' py-2 flex flex-col gap-4 '>
       <p className='text-2xl font-semibold underline'>
       Information We Collect
        </p>
       <div className='flex justify-end'>
       <p className='text-xl font-semibold underline'>
     
       Personal Information
        </p>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3 px-3'>
            <li>
            <span className='font-semibold'>* Identification Information:</span>
            Name, address, email address, phone number, date of birth.
            </li>
            <li>
            <span className='font-semibold'>* Health Information:</span>  Medical history, test results, prescriptions, and other health-related information.
            </li>
           
          </ul>
        </p>
       </div>


       <div className='flex justify-end'>
       <p className='text-xl font-semibold underline'>
       Non-Personal Information
        </p>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3 px-3'>
            <li><span className='font-semibold'>* Usage Data: </span>
            Information about how you use our website, such as your IP address, browser type, and browsing actions.
            </li>
            <li>
            <span className='font-semibold'>* Cookies and Tracking Technologies:</span> We use cookies and similar tracking technologies to track activity on our website and hold certain information.
            </li>
          
           
          </ul>
        </p>
       </div>

      
       </li>
        
       
       <li className='flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       How We Use Your Information
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            <span className='font-semibold'>* To Provide and Improve Services: :</span> To deliver the services you request, process transactions, and improve our services.
            </li>
            <li>
            <span className='font-semibold'>* Communication:</span>  To contact you with updates, marketing or promotional materials, and other information that may be of interest to you
            </li>
            <li>
            <span className='font-semibold'>* Personalization:</span>To personalize your experience and deliver content and product offerings relevant to your interests.
            </li>
            <li>
            <span className='font-semibold'>* Compliance and Protection:</span>To comply with legal obligations, enforce our terms and conditions, and protect our rights and interests.
            </li>
          </ul>
        </p>
       </div>
       </li>
      
       <li className='flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       Security of Your Information
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            We take reasonable measures to protect your information from unauthorized access, use, or disclosure. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
            </li>
          </ul>
        </p>
       </div>
       </li>


       
       <li className='flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       Your Privacy Rights
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            <span className='font-semibold'>* Access:</span> You can request access to the personal information we hold about you.
            </li>
            <li>
            <span className='font-semibold'>* Correction :</span>You can request corrections to any inaccurate or incomplete personal information. 
            </li>
            <li>
            <span className='font-semibold'>* Deletion :</span>You can request the deletion of your personal information, subject to certain exceptions.
            </li>
            <li>
            <span className='font-semibold'>* Objection :</span>You can object to the processing of your personal information.
            </li>
            <li>
            <span className='font-semibold'>* Portability :</span>You can request a copy of your personal information in a structured, commonly used, and machine-readable format.
            </li>
           
          </ul>
        </p>
       </div>
       </li>
      
 

       

       <li className='flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       Security of Your Information
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            We take reasonable measures to protect your information from unauthorized access, use, or disclosure. However, no method of transmission over the Internet or electronic storage is completely secure, and we cannot guarantee absolute security.
            </li>
          </ul>
        </p>
       </div>
       </li>

     

       <li className='flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       Your Privacy Rights
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            <span className='font-semibold'>Access:</span> 
            You can request access to the personal information we hold about you.
            </li>


            <li>
            <span className='font-semibold'>Correction: </span> 
            You can request corrections to any inaccurate or incomplete personal information.
            </li>
            <li>
            <span className='font-semibold'>Deletion: </span> 
            You can request the deletion of your personal information, subject to certain exceptions.
            </li>
            <li>
            <span className='font-semibold'>Objection: </span> 
            You can object to the processing of your personal information.
            </li>
            <li>
            <span className='font-semibold'>Portability: </span> 
            You can request a copy of your personal information in a structured, commonly used, and machine-readable format.
            </li>


          </ul>
        </p>
       </div>
       </li>

       <li className='flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       Children's Privacy
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            Our services are not intended for individuals under the age of 18. We do not knowingly collect personal information from children under 18. If we become aware that we have collected personal information from a child under 18, we will take steps to delete such information.
            </li>
          </ul>
        </p>
       </div>
       </li>
       <li className=' flex flex-col gap-3 py-2'>
       <p className='text-2xl font-semibold underline'>
       Changes to This Privacy Policy
        </p>
       <div className='flex justify-end'>
       <p className='w-4/5'>
          <ul className=' m-0 p-0 flex flex-col gap-3'>
            <li>
            We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page. You are advised to review this Privacy
            </li>
          </ul>
        </p>
       </div>
       </li>

       
    </ul>
   </div>
</div>
  )
}

export default privacy
