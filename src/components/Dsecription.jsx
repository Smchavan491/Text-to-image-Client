import React from 'react'
import { assets } from '../assets/assets'
import { motion } from 'framer-motion'


const Dsecription = () => {
  return (
    <motion.div 
      initial={{ opacity: 0.2, y: 100 }}
      transition={{ duration: 1 }}
      whileHover={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}

    className='flex flex-col items-center justify-center my-24 p-6 md:px-28'>
      <h1 className='text-3xl sm:text-4xl font-semibold mb-2'>Create AI Images</h1>
      <p className='text-gray-500 mb-8'>
        Turn your imaginations into visuals
      </p>

    <div className='flex flex-col gap-5 md:gap-14 md:flex-row items-center'>
        <img src={assets.sample_img_1} alt="" className='w-80 xl:w-96 rounded-lg' />
    {/* </div> */}
        <div>
        <h2 className='text-3xl font-medium max-w-lg mb-4'>
            Introducing the AI-powered Text to Image Generation
        </h2>
        <p className='text-gray-600 mb-4'>
            Experience the magic of AI-powered creativity with our Text-to-Image conversion tool. Just
            type in your idea — whether it’s a “sunset over a mountain” or “a futuristic city” — and
            watch as it transforms into a beautiful, high-quality image in seconds. It’s fast, fun, and
            perfect for artists, designers, or anyone with an imagination!
        </p>
        <p className='text-gray-600 mb-4'>Turn your words into stunning visuals — just type your idea and watch it come to life!
            From products visuals to charecter designs and portraits,even
            concepts that don't yet exists can be visualized effortlessly.
        </p>

        </div>
    </div>

    </motion.div>
  )
}

export default Dsecription
