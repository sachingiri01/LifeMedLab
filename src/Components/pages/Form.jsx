import React from 'react'
import { useState ,useRef,useEffect} from 'react'
import { useLoaderData, useLocation } from 'react-router-dom'
import { getcookies } from '../../../cookie_utilites'
import { useNavigate } from 'react-router-dom'
const Form = () => {


    const medicalLabTests = [
        "Complete Blood Count (CBC)",
        "Basic Metabolic Panel (BMP)",
        "Comprehensive Metabolic Panel (CMP)",
        "Liver Function Tests (LFTs)",
        "Renal Function Panel (RFT)",
        "Lipid Profile",
        "Thyroid Function Tests",
        "Coagulation Panel",
        "Urinalysis (UA)",
        "Blood Glucose Test",
        "Serum Electrolytes",
        "Cultures (e.g., blood, urine)",
        "Genetic Testing",
        "Immunological Tests",
        "Hormone Tests",
        "Toxicology Screen",
        "Tumor Markers",
        "Microbiology Tests",
        "Viral Tests",
        "Allergy Tests",
        "Cardiac Enzyme Tests",
        "Bone Markers",
        "Arterial Blood Gas (ABG) Tests",
        "Drug Monitoring Tests",
        "Pregnancy Tests",
        "Pathology Tests",
        "Radiology Imaging Tests (e.g., X-ray, CT scan, MRI)",
        "Endoscopy and Biopsy",
        "Electrocardiogram (ECG or EKG)",
        "Echocardiogram (ECHO)",
        "Holter Monitor",
        "Pulmonary Function Tests (PFTs)",
        "Sleep Studies",
        "DEXA Scan (Bone Density Test)",
        "Electromyography (EMG)",
        "Nerve Conduction Studies (NCS)"
    ];  
      const [Name, setName] = useState('')
      const [email, setemail] = useState('')
      const [numer, setnumer] = useState('')
      const [test, settest] = useState('')
      const [city, setcity] = useState('')
      const [address, setaddress] = useState('');
      const [arr, setarr] = useState([]);
      const [pass, setpass] = useState('')
      const [vid, setvid] = useState('')
      const [age, setage] = useState('')
      const [result, setresult] = useState([])
      const bars = useRef(null)
      


      useEffect(() => {
        window.scrollTo(0,0);
      }, [])
      useEffect(() => {
        let cookie=getcookies('User');
        if(cookie){
          setName(cookie.name);
          setemail(cookie.email);
          setage(cookie.age);
          setcity(cookie.city);
          setnumer(cookie.phone_number);
          setpass(cookie.password);
          setaddress(cookie.address)
        }
       
      }, [])
      
      
    const handlename=(e)=>{
        setName(e.target.value);
    }
    const handleemail=(e)=>{
        setemail(e.target.value);
    }
    const handlenum=(e)=>{
        setnumer(e.target.value);
    }

    const handletest=(e)=>{
        settest(e.target.value);
        let h=e.target.value;
         h=h.toLowerCase();
         let arr1=medicalLabTests.filter((item)=>{
            return item.toLowerCase().includes(h);
         })
         bars.current.style.display="block";
         setresult(arr1);
         if(arr1.length!=0) show_test(); 

    }
    const show_test=()=>{
     const searched=(item)=>{
           bars.current.style.display="none";
           settest(item);
     }
        return<>
        <div className="absolute bg-white border font-serif rounded-md border-gray-300 mt-1 z-50 max-h-[400px] overflow-y-auto" ref={bars} >
      {result.map((item, index) => (
        <div key={index} className="px-2 py-1 hover:bg-gray-100 cursor-pointer">
          <p onClick={()=>searched(item)}>{item}</p>
        </div>
      ))}
    </div>
        </>
    }
    const handlecity=(e)=>{
        setcity(e.target.value);
    }
    const handlead=(e)=>{
        setaddress(e.target.value);
    }
    const handlepass=(e)=>{
        setpass(e.target.value);
    }
    const handleage=(e)=>{
        // console.log(e.target.value)
        setage(e.target.value);
    }
    
    const handlevid=(e)=>{
        let idd = Math.floor(Math.random() * (5000 - 1000 + 1)) + 1000;
        setvid(idd);
        console.log(idd);
        e.target.value=idd;

    }
    // console.log(Name);
    const handlesave=()=>{
        const detail = ({
            name: Name,
            email: email,
            age:age,
            number: numer,
            test: [test],
            city: city,
            vid:vid,
            address: address,
        });
        setarr(detail);
        let res=fetch("http://localhost:3000/",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...detail,numer})});
        setName('')
        setaddress('');
        setage('');
        setcity('');
        setemail('');
        setnumer('');
        setpass("");
        settest('');
        setvid("");
        alert("Submitted Successfully\nLogin for more details")
        
        
    
    }
    const val = useRef(null)
    const location=useLocation();
   useEffect(() => {
    const fifo=location.state;
    // console.log(info)
    if(fifo){
     settest(fifo.id)
    }
   }, [])
  
  


  return (
    <div className='min-h-screen bg-green-50'>
        <div className='text-black min-h-screen  flex flex-col py-5 gap-8 items-center'>
      <p className='text-3xl font-bold py-2 max-[600px]:text-2xl'>Welcome to your Dashboard</p>
    <div className=' w-2/6 max-[1300px]:w-3/6 max-[800px]:w-4/6 max-[500px]:w-11/12 flex flex-col gap-2 text-black text-xl'>
    
     <div>
      <p className='text-xl font-bold'>Name</p>
      <input type="text" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' name="" onChange={handlename} value={Name}   />
    
     </div>

     <div>
      <p className='text-xl font-bold'>Email id</p>
      <input type="text" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='@gmail.com' name=""value={email}   onChange={handleemail}  id="1" />
     </div>
     <div>
      <p className='text-xl font-bold'>Age</p>
      <input type="text" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' name="" onChange={handleage} value={age}  />
     </div>


     <div>
      <p className='text-xl font-bold'>Phone No.</p>
      <input type="test" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='' name="" onChange={handlenum} value={numer}  id="2" />
     </div>
    
     <div>
      <p className='text-xl font-bold'>Test</p>
      <input  type="text" ref={val} className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='' name="" onChange={handletest} value={test}   id="3" />
      {show_test()}
     </div>
     <div>
      <p className='text-xl font-bold'>City</p>
      <input type="text" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='' name="" onChange={handlecity} value={city}  id="4" />
     </div>
     <div>
      <p className='text-xl font-bold'>Your visit id</p>
      <input type="tesxt" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='' name="" onClick={handlevid} readOnly  id="5" />
     </div>
     <div>
      <p className='text-xl font-bold'>Password for login</p>
      <input type="password" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='' name="" onChange={handlepass} value={pass}  id="6" />
     </div>
     <div>
      <p className='text-xl font-bold'>Address</p>
      <input type="test" className='w-full rounded-md  px-2 bg-gray-500 text-gray-200 h-10' placeholder='' name="" onChange={handlead} value={address}   id="7" />
     </div>
    
     
     
     <button className='bg-slate-700 hover:bg-slate-600 font-bold text-lg rounded-md h-10  my-2 text-white' onClick={handlesave}>Save</button>
    </div>
    </div>
    </div>
  )
}

export default Form