import React from 'react'
import { useRef,useState,useEffect } from 'react'
import BG from "../../item/bg_contact.jpg";
import logo from "../../item/nrrrt.png" 
import { useNavigate } from 'react-router-dom';
import Navbar from './other_navbar'

 
const contactus = () => {

  const [first, setfirst] = useState('')
  const [last, setlast] = useState('')
  const [phone, setphone] = useState('')
  const [email, setemail] = useState()
  const [message, setmessage] = useState('')
  const [city, setcity] = useState('')
  const [topic, settopic] = useState('');
  const [arr, setarr] = useState([])
  const bg = useRef(null)

  useEffect(() => {
     window.scrollTo(0,0);
  }, [])
  
 const handlefirst=(e)=>{
             setfirst(e.target.value);
 }
 const handlelast=(e)=>{
    setlast(e.target.value);
}
const handleemail=(e)=>{
    setemail(e.target.value);
}
const handlephone=(e)=>{
    setphone(e.target.value);
}
const handlemessage=(e)=>{
    setmessage(e.target.value);
}
const handletopic=(e)=>{
    settopic(e.target.value);
}
 const handlecity=(e)=>{
    setcity(e.target.value);
}
const nevigate=useNavigate();
const home=()=>{
    nevigate('/')
}

const submit_detail=()=>{
    let n=Math.floor(Math.random()*10000);
     
  let   crr={
        "First_Name":first,
        "Last_Name":last,
        "Number":phone,
        "Email":email,
        "city":city,
        "Topic":topic,
        "Message":message
    }
    
    let res=fetch("http://localhost:3000/contact-us",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...crr})});
    setfirst('');
    setlast('');
    setphone('');
    setemail('');
    setcity('');
    settopic('');
    setmessage('');
   let confo= confirm("we will reach you sortly\n select yes to go to home page ");
   if(confo){
    nevigate('/');

   }
   else{
    nevigate('/our-services')
   }

}

 useEffect(() => {

   if(bg.current){
    bg.current.style.backgroundImage = `url("${BG}")`;
    // bg.current.style.backgroundSize = '';
   }
 }, [])



  return (
    <div className='h-auto px-3 py-3 ' ref={bg}>
        <Navbar/>
        <hr className='black border border-black ' />
        <div className='flex gap-1 justify-center  py-10 text-center '>
            <div className='w-2/5 px-5 max-[750px]:hidden max-[1000px]:w-4/5 shadow-lg text-white rounded-lg flex flex-col justify-around bg-slate-400'>
                <p className='text-3xl font-semibold underline'>Contact Our Team</p>
                <p>Have questions or need assistance? Reach out to us—we're here to help!</p>
               <p className='text-xl'> Get in touch with our team at LifeMedLabs for expert guidance and support.</p>
            </div>
            <div className='w-2/5 max-[750px]:w-11/12 max-[1000px]:w-4/5 max-[550px]:w-full text-white bg-blue-700 shadow-lg rounded-lg h-full'>
                <ul className='py-5 px-10 grid lg:grid-cols-2 max-[550px]:gap-2 max-[550px]:px-3 gap-6 sm:grid-cols-1'>
                    <li className='flex flex-col gap-3 '>
                        <label className='text-xl font-semibold flex' >First Name</label>
                        <input type="text" placeholder='Eg: Sachin' className='h-10 rounded-lg px-2 text-black' onChange={handlefirst} />
                    </li>

                    <li className='flex flex-col gap-3 '>
                        <label className='text-xl font-semibold flex' >Last Name</label>
                        <input type="text" placeholder='Eg: John' className='h-10 rounded-lg px-2 text-black' onChange={handlelast}  />
                    </li>

                    <li className='flex flex-col gap-3 '>
                        <label className='text-xl font-semibold flex' >Phone Number </label>
                        <input type="text" placeholder='Eg: 811XXXXX56' className='h-10 rounded-lg px-2 text-black' onChange={handlephone}  />
                    </li>

                    <li className='flex flex-col gap-3 '>
                        <label className='text-xl font-semibold flex' >Business Email </label>
                        <input type="text" placeholder='Eg: @gmail.com' className='h-10 rounded-lg px-2 text-black' onChange={handleemail} />
                    </li>

                    <li className='flex flex-col gap-3 '>
                        <label className='text-xl font-semibold flex' >City </label>
                        <input type="text" placeholder='Eg: Gkp' className='h-10 rounded-lg px-2 text-black' onChange={handlecity}  />
                    </li>

                    <li className='flex flex-col gap-3 '>
                        <label className='text-xl font-semibold flex' >Topic </label>
                        <input type="text" placeholder='Eg: Customer Services' className='h-10 rounded-lg px-2 text-black'onChange={handletopic}  />
                    </li>

                </ul>
                <div className='flex flex-col py-2 px-10  max-[550px]:gap-2 max-[550px]:px-3 items-start  gap-3 '>
                <p className='text-xl font-semibold underline'>
                    Messsage
                </p>
                <textarea type="text" name="" className='w-full rounded-lg min-h-[90px] px-2 py-2 text-wrap text-black' id="" placeholder='Type Your Message' onChange={handlemessage} />
               </div>
                 <button className='text-white w-full bg-yellow-500 rounded-xl h-10 mt-2 font-semibold text-xl' onClick={submit_detail}>Submit</button>
              </div>
        </div>
    </div>
  )
}

export default contactus