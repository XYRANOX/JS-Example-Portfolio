import React from 'react'
import { projects } from '@/data/index'
import { FaLocationArrow } from "react-icons/fa6";
import { Meteors } from './ui/meteors';

const Recentprojects = () => {
    return (
        <div className='py-20 w-full flex flex-col gap-28 items-center' id='projects'>
            <h1 className='text-2xl md:text-3xl lg:text-5xl mx-auto font-bold text-center'>A lists of my <span className='text-purple'>recent projects</span></h1>
            <div className=' w-full flex flex-wrap p-4 items-center justify-center gap-16'>
                {projects.map((item) => (
                    <div className='w-[80vw] sm:w-[570px] bg-[#04071da4] flex flex-col gap-4 overflow-hidden relative md:gap-7 p-6 rounded-3xl lg:min-h-[32.5rem] border  ' key={item.id}>
                        <div className='w-full relative z-10  '>
                            <img src={item.img} alt='image' className={`object-conatin ${item.ml && ' md:ml-6'} ${item.rotate && 'rotate-[3deg] mt-3'}`} />
                        </div>
                        <div className='relative' >
                            <h2 className='text-xl font-bold'>{item.title}</h2>
                            <p className='text-blue-100'>{item.des}</p>
                            <Meteors number={40} />
                        </div>
                        <div className='flex justify-between md:mt-10 relative'>
                            <div className='flex items-center '>
                                {item.iconLists.map((icon) => (
                                    <div className='h-8 p-1.5 w-8 border rounded-full bg-black relative -ml-3 flex items-center justify-center '>
                                        <img src={icon} alt="icon" className='object-contain ' />
                                    </div>
                                ))}
                            </div>
                            <div className='flex items-center cursor-pointer border border-transparent hover:border-white-100 transition-all px-4 py-2 rounded-lg gap-2'>
                                <p>Visit</p>
                                <FaLocationArrow />
                            </div>
                            <Meteors number={40} />
                        </div>
                        <Meteors number={40} />

                    </div>
                ))}
            </div>

        </div>
    )
}

export default Recentprojects