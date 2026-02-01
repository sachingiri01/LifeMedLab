import { data } from 'autoprefixer';
import cookies from 'react-cookies';
import { json } from 'react-router-dom';

export  function setcookie(detail){
       const value=JSON.stringify(detail);
        console.log(value);
       const expire=new Date();
       expire.setDate(expire.getTime()+6000);
       cookies.save('User',value,{path:'/',expire});
}
export  function setsigncookie(name,pass,email,exp){
    const value=JSON.stringify({name,pass,email,exp});

    const expire=new Date();
    expire.setDate(expire.getTime()+exp);
    cookies.save('sign',value,{path:'/',expire});
}
export function getcookies(name){
    const cookie=cookies.load(name);
    return cookie ?cookie:null;
}
export function deletecookies(name){
    cookies.remove(name,{path:'/'});
}