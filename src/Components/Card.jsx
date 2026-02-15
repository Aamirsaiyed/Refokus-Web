import React from 'react'
import { LuArrowRight } from 'react-icons/lu'

const Card = ({ width, start , para , hover }) => {
    return (
        <div className={` ${width} hover:${hover} gap-5 bg-zinc-800 p-5 rounded-xl min-h-[30rem] flex flex-col justify-between `}>
            <div className='w-full'>
                <div className='w-full  flex justify-between    items-center'>
                    <h3>One Heading</h3>
                    <LuArrowRight />
                </div>
                <h2 className='text-3xl font-medium mt-10'>Whatever Heading</h2>
            </div>
            <div className='down w-full'>
                <h3 className='text-5xl font-semibold tracking-tighter leading-none'>Whatever Heading</h3>
                {
                    start && <button className='rounded-full py-2 px-8 border-[1px] border-zinc-50 mt-3'> Get Started </button>
                }
                {
                    para && <p className='text-sm text-zinc-500 font-medium mt-3'>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
                }

            </div>


        </div>
    )
}

export default Card