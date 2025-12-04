import React from 'react'
import Img1 from '../../pic/women/women (1).png'
import Img2 from '../../pic/women/women2.jpg'
import Img3 from '../../pic/women/women3.jpg'
import Img4 from '../../pic/women/women4.jpg'
import { FaStar } from 'react-icons/fa6'
import 'aos/dist/aos.css'




const ProductData = [
    {
        id: 1,
        img: Img1,
        title: "Women Ethnic",
        rating: 5,
        color: "White",
        aosDelay: "0",
    },
    {
        id: 2,
        img: Img2,
        title: "Women Western",
        rating: 4.5,
        color: "Red",
        aosDelay: "200",
    },
    {
        id: 3,
        img: Img3,
        title: "Googles",
        rating: 4.7,
        color: "brown",
        aosDelay: "400",
    },
    {
        id: 4,
        img: Img4,
        title: "Printed T-Shirt",
        rating: 4.4,
        color: "Yellow",
        aosDelay: "600",
    },
    {
        id: 5,
        img: Img2,
        title: "Women T-Shirt",
        rating: 4.4,
        color: "Pink",
        aosDelay: "800",
    },
]
const Product = () => {
    return (
        <>
            <div className='mt-14 mb-12'>
                <div className='container'>
                    {/* Header section  */}
                    <div className='text-center mb-10 max-w-[600px] mx-auto'>
                        <p className='text-sm text-primary'>Top Selling Products for you</p>
                        <h1 className='text-3xl font-bold '>products</h1>
                        <p className='text-xs text-gray-400'>Lorem ipsum doller sit amet consectature adivpescing elite  vitae ad sit exporious modi sit</p>
                    </div>
                    {/* Body section */}
                    <div>
                        <div className='grid grid-cols-1 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 place-items-center gap-5'>
                            {/* card section */}
                            {ProductData.map((data) => (
                                
                                <div data-aos="fade-up" data-aos-delay={data.aosDelay} key={data.id} className='space-y-3'>
                                
                                    <img src={data.img} className='h-[220px] w-[150px] object-cover rounded-md hover:scale-110 duration-300 ' />
                                    <div className='font-semibold'>{data.title} </div>
                                    <p className='text-sm text-gray-700'>{data.color}</p>
                                    <div className='flex items-center gap-1'>
                                        <FaStar className='text-yellow-400'  />
                                        <span>{data.rating} </span>
                                    </div>
                                </div>
                            ))}

                        </div>
                        {/* view all button */}
                        <div className='flex justify-center'>
                            <button  className='text-center mt-10 cursor-pointer bg-primary text-white py-1 px-5 rounded-md'>View all button</button>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Product
