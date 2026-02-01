import React, { useEffect,useState } from 'react'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
const my_detail = () => {
   const nevigate=useNavigate();
    const [show, setshow] = useState([])
    const location =useLocation();
    
    let info=location.state;
     if(!info){
        alert("Some error Ocurred")
        nevigate("/");
     }

const get_data= async()=>{
    let req=await fetch(`http://localhost:3000?email=${info.id.vid}&vid=${info.id.id}`);
    let data=await req.json();
    setshow(data);

} 

useEffect(() => {
  get_data()
}, [])
useEffect(() => {
    window.scrollTo(0,0);
  }, [])
  
 const Nothing=()=>{
    return(
        <>
         <div className='w-full bg-slate-400 h-16 my-3  flex text-white text-lg rounded-lg  items-center justify-around gap-3'>
               <p>
                No Match Found 
               </p>
               <p>Recheck plz</p>
</div>
       
        </>
    )
 }

const data=show;
const Attribute=({detail})=>{
    return(
        <>
         <div className='w-full bg-slate-400 h-16 my-3  flex text-white text-lg rounded-lg  items-center justify-around gap-3'>

<div className='w-1/6 text-center'>
        <p className=' text-wrap'>
            {detail.name}
        </p>
    </div>
    <div className='w-1/6 text-center'>
        <p className='   text-wrap'>
        {detail.age} Years old
        </p>
    </div >
    <div className='w-2/12 text-center text-wrap'>
      
        <p className=' text-wrap max-[1000px]:hidden'> {detail.email}</p>
    </div>
    <div className='w-1/12 text-center'>
       
        <p className='text-wrap'> {detail.city}</p>
    </div>
    <div className='w-3/12 text-center'>
       
       <p className='  text-wrap'> {detail.number}</p>
   </div>
   <div className='w-2/12 text-center'>
       
       <p className='  text-wrap text-green-800 underline' >  <a href="">Get the report</a> </p>
   </div>
</div>
        
        
        </>
    )
}
  return (
    <div className='min-h-screen justify-center flex  py-10 '>
      <div className='bg-slate-600 rounded-xl py-5    min-h-screen w-11/12 h-full'>
          
             <div className='text-white flex justify-around bg-green-600 h-9 items-center px-6'>
                <p>Name</p>
                <p>Age </p>
                <p className='max-[1000px]:hidden'>Email id</p>
                <p>City</p>
                <p>Number</p>
                <p>Download report</p>
             </div>
              {
             
               
           show.length!=0?<Attribute key={show.vid} detail={show} />: <Nothing />

              }  
           
        
      </div>
    </div>
  )
}

export default my_detail
