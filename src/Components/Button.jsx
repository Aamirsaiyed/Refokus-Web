import React from 'react'
import { BsArrowReturnRight } from "react-icons/bs"


const Button = ({ text }) => {
    return (
        <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-zinc-100 text-black rounded-full flex items-center justify-center gap-2 sm:gap-3 hover:bg-zinc-200 transition-all duration-200 hover:scale-105 min-w-[120px] sm:min-w-[140px]">
            <span className='font-medium text-xs sm:text-sm whitespace-nowrap'>
                {text || "Get Started"}
            </span>
            <BsArrowReturnRight className="w-3 h-3 sm:w-4 sm:h-4 flex-shrink-0" />
        </button>
    )
}

export default Button