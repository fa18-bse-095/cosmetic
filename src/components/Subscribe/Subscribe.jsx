import React from 'react'
import Banner from '../../pic/website/orange-pattern.jpg'



const BannerImg ={
    backgroundImage:`url(${Banner})`,
    backgroundPosition:"center",
    backgroundRepeat:"no-repeat",
    backgroundSize:"cover",
    width:"100%",
    height:"100%",
}
const Subscribe = () => {
  return (
   <>
    <div data-aos="zoom-in" className='mb-20 bg-gray-100 dark:bg-gray-800 text-white' style={BannerImg}>
        <div className='container backdrop-blur-sm py-10'>
            <div className='space-y-6 max-w-xl mx-auto'>
                <h1 className='text-2xl sm:text-4xl text-center sm:text-left font-semibold'>Get Notified About New Products</h1>
                <input data-aos="fade-up" type='text' placeholder='Enter Your Email' className='w-full p-3'/>  
            </div>
        </div>
    </div>
   </>
  )
}

export default Subscribe
