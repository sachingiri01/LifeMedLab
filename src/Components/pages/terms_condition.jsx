import React from 'react'
import { useEffect } from 'react'
const terms_condition = () => {

  useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
  return (
    <div className='min-h-screen px-3'>
        <div className='min-h-[300px] bg-slate-200 shadow-lg flex flex-col justify-evenly text-center items-center '>
          <span className='shadow-lg text-5xl font-serif font-semibold max-[800px]:text-4xl'> Terms and Condition</span>
          <p className='w-3/5 text-green-600'>Welcome to LifeMedLab. These Terms and Services ("Terms") govern your use of our website and services. By accessing or using our website, you agree to comply with and be bound by these Terms. If you do not agree with these Terms, you should not use our services.</p>
        </div>
       <div className='py-3 my-5 px-3 shadow-xl rounded-xl border-2 border-gray-500'>
        <ul className='max-[600px]:text-sm'>
           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
            Services
            </p>

            <div className='flex justify-end'>
           <p className='w-4/5'>
           LifeMedLab provides medical testing, laboratory services, and related information ("Services"). Our Services are designed to provide you with accurate and timely results and medical information.
            </p>
           </div>
           
           </li>
           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           Eligibility
            </p>
            <div className='flex justify-end'>
           <p className='w-4/5'>
            To use our Services, you must be at least 18 years old or have the consent of a legal guardian. By using our Services, you represent and warrant that you meet these eligibility requirements.
            </p>
           </div>
           </li>
           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           User Responsibilities
            </p>
           <div className='flex justify-end'>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3'>
                <li>
                <span className='font-semibold'>* Accuracy of Information:</span> You agree to provide accurate, current, and complete information when using our Services.
                </li>
                <li>
                <span className='font-semibold'>* Confidentiality:</span> You are responsible for maintaining the confidentiality of any account information, including your username and password.
                </li>
                <li>
                <span className='font-semibold'>* Compliance:</span>You agree to comply with all applicable laws and regulations when using our Services.
                </li>
              </ul>
            </p>
           </div>
           </li>
          
           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           Privacy Policy
            </p>
           <div className='flex justify-end'>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3'>
                <li>
                Your use of our Services is also governed by our Privacy Policy. Please review our Privacy Policy to understand how we collect, use, and protect your information.
                </li>
              </ul>
            </p>
           </div>
           </li>


           
           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           Payment Terms
            </p>
           <div className='flex justify-end'>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3'>
                <li>
                <span className='font-semibold'>* Fees:</span>  Fees for our Services are outlined on our website. You agree to pay all applicable fees.
                </li>
                <li>
                <span className='font-semibold'>* Payment Methods:</span> We accept various payment methods, including credit cards and other electronic payments.
                </li>
               
              </ul>
            </p>
           </div>
           </li>
          
     

           <li className=' py-2 flex flex-col gap-4 '>
           <p className='text-2xl font-semibold underline'>
           Refund Policy
            </p>
           <div className='flex justify-end'>
           <p className='text-xl font-semibold underline'>
           General Refund Policy
            </p>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3 px-3'>
                <li>
               We strive to ensure that you are completely satisfied with our Services. However, if you are not satisfied, we offer the following refund policy:
                </li>
                <li>
                <span className='font-semibold'>* Payment Methods:</span> We accept various payment methods, including credit cards and other electronic payments.
                </li>
               
              </ul>
            </p>
           </div>


           <div className='flex justify-end'>
           <p className='text-xl font-semibold underline'>
           Eligibility for Refunds
            </p>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3 px-3'>
                <li><span className='font-semibold'>* Service Issues: </span>
                If there is an error on our part in the delivery of Services, you may be eligible for a full or partial refund.
                </li>
                <li>
                <span className='font-semibold'>* Cancellation:</span> If you cancel your order before the sample collection or any Services have been rendered, you may be eligible for a full refund.
                </li>
                <li>
                <span className='font-semibold'>* Non-Refundable Services:</span>Certain services, such as special order tests or those requiring significant upfront costs, may be non-refundable. These will be clearly indicated at the time of purchase.
                </li>
               
              </ul>
            </p>
           </div>

           <div className='flex justify-end'>
           <p className='text-xl font-semibold underline'>
           Refund Process
            </p>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3 px-3'>
                <li><span className='font-semibold'>* Request: </span>
                To request a refund, please contact our customer service team at [Email Address] within 30 days of receiving your results.

                </li>
                <li>
                <span className='font-semibold'>* Review:</span> We will review your request and notify you of the approval or rejection of your refund.
                </li>
                <li>
                <span className='font-semibold'>* Approval:</span> If approved, your refund will be processed, and a credit will automatically be applied to your original method of payment within a certain amount of days.
                </li>
               
              </ul>
            </p>
           </div>
           </li>
            

           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           Limitation of Liability
            </p>
           <div className='flex justify-end'>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3'>
                <li>
                To the fullest extent permitted by law, LifeMedLab shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses, resulting from your use of our Services.
                </li>
              </ul>
            </p>
           </div>
           </li>

           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           Changes to Terms
            </p>
           <div className='flex justify-end'>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3'>
                <li>
                We may modify these Terms at any time. Any changes will be posted on this page, and it is your responsibility to review these Terms periodically. Your continued use of the Services after any changes signifies your acceptance of the new Terms.
                </li>
              </ul>
            </p>
           </div>
           </li>


           <li className=' py-2'>
           <p className='text-2xl font-semibold underline'>
           Disclaimers
            </p>
           <div className='flex justify-end'>
           <p className='w-4/5'>
              <ul className=' m-0 p-0 flex flex-col gap-3'>
                <li>
                <span className='font-semibold'>No Medical Advice:</span> 
                Our Services are for informational purposes only and are not a substitute for professional medical advice, diagnosis, or treatment.
                </li>


                <li>
                <span className='font-semibold'>Accuracy of Results: </span> 
                While we strive for accuracy, we do not guarantee that the results provided by our Services are error-free.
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

export default terms_condition
