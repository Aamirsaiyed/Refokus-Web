import React from 'react'

const Stripe = ({ val }) => {
    return (
        <div className="
      w-1/2 sm:w-1/3 lg:w-1/6
      px-4 py-3 sm:py-4
      flex justify-between items-center
      border-t border-b border-r border-zinc-600
      text-sm sm:text-base
    ">
            <img
                className="h-5 sm:h-6 lg:h-7 object-contain"
                src={val.url}
                alt=""
            />

            <span className="font-semibold">
                {val.number}
            </span>
        </div>
    )
}


export default Stripe