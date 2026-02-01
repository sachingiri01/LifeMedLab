import React from 'react'
import Typewriter from "typewriter-effect";
const PAGENOTFOUND = () => {
  return (
    <div className='flex items-center justify-center min-h-[500px] bg-green-400'>
           <h1 className='font-serif font-semibold text-3xl ' >  <Typewriter
                onInit={(typewriter) => {
                    typewriter
                        .typeString("Error 404 :(")
                        .deleteAll()
                        .typeString("Page Not Found....")
                        .start();
                }}
            /></h1>
    </div>
  )
}

export default PAGENOTFOUND
