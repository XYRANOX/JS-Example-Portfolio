import { companies } from '@/data'
import React from 'react'

const Comp = () => {
    return (
        <div className='flex flex-wrap max-w-[80vw] justify-center gap-x-20 gap-y-10 mb-32 md:max-w-[70vw] mx-auto lg:max-w-[50vw]'>
            {companies.map((item) => (
                <div className='flex gap-2 items-center' key={item.id}>
                    <img src={item.img} alt="" />
                    <img src={item.nameImg} alt="" />
                </div>
            ))}
        </div>
    )
}

export default Comp