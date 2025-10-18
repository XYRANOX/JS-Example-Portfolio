import React from 'react'
import ButtonCard from './ui/ButtonCard'
import { wayData } from '@/data'

const Way = () => {
  return (
    <div className='py-20 w-full flex flex-col gap-28 items-center' id='way'>
      <h1 className='text-3xl md:text-3xl lg:text-5xl mx-auto font-bold text-center'>My Way of <span className='text-purple'>Developing</span></h1>
      <div className=' w-full flex flex-wrap p-4 items-center justify-center gap-16'>
        {wayData.map((item) => (
          <ButtonCard
            phase={item.phase}
            title={item.title}
            desc={item.desc}
            key={item.phase}
          />
        ))}
      </div>
    </div>
  )
}

export default Way