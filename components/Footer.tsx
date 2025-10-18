import React from 'react'
import Button from './ui/Button'
import { FaLocationArrow } from 'react-icons/fa6'
import { socialMedia } from '@/data'

const Footer = () => {
  return (
    <div className='py-20 w-full px-2 gap-8 flex flex-col items-center'>
      <div>
        <h1 className='text-3xl md:text-3xl lg:text-5xl lg:max-w-[45vw] mx-auto font-bold text-center'>Ready to take <span className='text-purple'>Your Digital Presence </span>to next level ?</h1>
        <p className='text-lg text-center text-blue-100 mt-6 md:mt-10'>Reach out to me today and let's discuss how I can help you <span className='text-purple'>Achieve Your Goal</span>  </p>
      </div>
      <a href="mailto:blackdeviltaken@gmail.com">
        <Button
          title="Let's get in touch"
          icon={<FaLocationArrow />}
          position="right"
        />
      </a>
      <div className='mt-10 flex flex-col items-center md:flex-row md:justify-between md:items-center w-full '>
        <p>Copyright &copy; 2024 Xyranox</p>
        <div className='flex gap-10 mt-5'>
          {socialMedia.map((icon) => (
            <div key={icon.id}className=' w-12 h-12 md:font-xl flex items-center rounded justify-center rounded border backdrop-filter bg-black-200 border border-black-300 backdrop-blur-lg'>
               <img src={icon.img} alt="icon" height={25} width={25} />
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default Footer