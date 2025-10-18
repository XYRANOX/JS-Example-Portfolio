import React from 'react'
import { TypewriterEffectSmooth } from './Typewriter';
import { Meteors } from './meteors';

const ButtonCard = ({
    title,
    phase,
    desc,
    key
}:
    {
        title: { text: string; className?: string | undefined; }[];
        phase: string;
        desc: string;
        key: string;
    }) => {
    return (
        <button key={key} className="relative overflow-hidden rounded-3xl p-px focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2 focus:ring-offset-slate-50">
            <div className="absolute inset-[-1000%] animate-[spin_2s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)]" />
            <div className=" rounded-3xl flex flex-col gap-10 items-center bg-slate-950 px-6 pt-10 w-[360px] pb-20 text-sm font-medium text-white backdrop-blur-3xl">
                <div>
                    <h3 className='text-blue-100 uppercase tracking-[0.2rem] mb-5 font-light text-xs'>{phase}</h3>
                    <TypewriterEffectSmooth words={title} />
                </div>
                <p className='max-w-[300px] text-center '>{desc}</p>
                <Meteors />
            </div>
        </button>
    )
}

export default ButtonCard 