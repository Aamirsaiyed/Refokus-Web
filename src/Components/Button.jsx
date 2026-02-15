import React from 'react'
import { BsArrowReturnRight } from "react-icons/bs"


const Button = ({ text }) => {
    return (
        <button className="px-6 py-2 bg-zinc-100  text-black rounded-full flex items-center gap-3 hover:bg-zinc-200 transition">
            <span className='font-medium text-sm'>  {text || "Get Started"}</span>
            <BsArrowReturnRight />
        </button>
    )
}

export default Button