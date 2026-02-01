import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { Route,Routes } from 'react-router-dom'
import Navbar from './Components/Navbar.jsx'
import Footer from './Components/Footer.jsx'
import Form from './Components/pages/Form';
import My_result from "./Components/pages/my_result.jsx"
import { BrowserRouter } from 'react-router-dom'
import My_detail from "./Components/pages/my_detail.jsx"
import Login from  "./Components/pages/login.jsx"
import Sign from "./Components/pages/signup.jsx"
import Popup from "./Components/pages/popup.jsx"
import Logout from './Components/pages/Logout.jsx'
import Home from './Components/pages/home.jsx'
import Contact from './Components/pages/contactus.jsx'
import { useLocation } from 'react-router-dom'
import { useState,useEffect } from 'react'
import { createContext } from 'react'
import { login_detail } from './Contex/context.js'
import PAGENOTFOUND from "./Components/pages/PAGENOTFOUND.jsx"
import Your_search from './Components/your_search.jsx'
import login from './Components/pages/login.jsx'
import  All_test from './Components/pages/all_test.jsx'
import Doctor_report from './Components/pages/doctor_report.jsx'
import About from './Components/pages/about_us.jsx'
import Services from './Components/pages/our_services.jsx'
import Term from './Components/pages/terms_condition.jsx'
import Privacy from './Components/pages/privacy.jsx'
import Form_detail from './Components/pages/Form_detail.jsx'
import Blog from "./Components/pages/blog.jsx"
import Post from "./Components/pages/posts.jsx"
import { CookiesProvider, useCookies } from 'react-cookie'
const Layout = () => {
  const mycontext=createContext();
  const location = useLocation();
  
  return (
    <React.StrictMode>
     
      {location.pathname !== '/home'&&location.pathname!=='/doctor_report'&&location.pathname!=='/contact-us' && <Navbar />}
        <Routes>
          <Route path="/form" element={<Form />} />
          <Route path="/" element={<App />} />
          <Route path="/my_result" element={<My_result />} />
          <Route path="/my_detail" element={<My_detail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Sign />} />
          <Route path="/popup" element={<Popup />} />
          <Route path="/home" element={<Home  />} />
          <Route path="/logout" element={<Logout  />} />
          <Route path="/your_search/:name" element={<Your_search  />} />
          <Route path="/all_test" element={<All_test/>} />
          <Route path="/doctor_report" element={<Doctor_report/>} />
          <Route path="/contact-us" element={<Contact/>} />
          <Route path="/about-us" element={<About/>} />
          <Route path="/our-services" element={<Services/>} />
          <Route path="/terms-and-condition" element={<Term/>} />
          <Route path="/privacy-policy" element={<Privacy/>} />
          <Route path="/sign-up-form" element={<Form_detail/>} />
          <Route path="/blog/:name" element={<Blog/>} />
          <Route path="/posts/:name" element={<Post/>} />
          <Route path="*" element={<PAGENOTFOUND/>} />
        </Routes>
        <Footer />
    </React.StrictMode>
  );
};
const RootComponent = () => (
  <BrowserRouter>
     <CookiesProvider>
    <Layout />
    </CookiesProvider>
   </BrowserRouter> 
  
);

ReactDOM.createRoot(document.getElementById('root')).render(<RootComponent />);