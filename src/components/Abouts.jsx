import React from 'react'
import brand_img from '../assets/brand_img.png'
import { motion } from "motion/react"


const About = () => {
  return (
    <motion.div 
    initial={{opacity: 0, x: 200}}
    transition={{duration: 1.5}}
    whileInView={{opacity: 1, x: 0}}
    viewport={{once: true}}

    className='flex flex-col items-center justify-center container mx-auto py-14 md:py-20 lg:py-32 w-full overflow-hidden' id='About'>
        <h1 className='text-2xl sm:text-4xl font-bold mb-2'>About <span
        className='underline underline-offset-4 decoration-1 under font-light'>Our Brand</span></h1>
        <p className='text-grey-500 max-w-80 text-center mb-8'>Passionate About Properties, Dedicated to Your Vision</p>
        <div className='flex flex-col md:flex-row items-center md:items-start md:gap-20'>
            <img src={brand_img} alt="" className='w-full sm:w-1/2 max-w-lg' />
            <div className='flex flex-col items-center md:items-start mt-10 text-grey-600'>
                <div className='grid grid-cols-2 gap-6 md:gap-10 w-full 2xl:pr-28'>
                    <div>
                        <p className='text-4xl font-medium text-grey-800'>10+</p>
                        <p>Years of Experience</p>
                    </div>
                     <div>
                        <p className='text-4xl font-medium text-grey-800'>12+</p>
                        <p>Projects Completed</p>
                    </div>
                     <div>
                        <p className='text-4xl font-medium text-grey-800'>20+</p>
                        <p>Mn. Sq. Ft. Delivered</p>
                    </div>
                     <div>
                        <p className='text-4xl font-medium text-grey-800'>25+</p>
                        <p>Ongoing Projects</p>
                    </div>
                </div>
                <p className='my-10 max-w-lg'>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>
                <button className='bg-blue-500 text-white py-2 px-8 rounded'>Learn More</button>
            </div>
        </div>
    </motion.div>
  )
}

export default About
