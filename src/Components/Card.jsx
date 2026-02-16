import React from 'react'
import { LuArrowRight } from 'react-icons/lu'
import { motion } from 'framer-motion'

const Card = ({ width, start, para, hover, header, title, description }) => {
    return (
        <motion.div
            whileHover={{
                padding: hover ? "30px" : "20px",
                scale: hover ? 1.02 : 1,
            }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className={`
                bg-zinc-800/80 backdrop-blur-sm p-5 sm:p-6 md:p-8 rounded-2xl ${width} 
                min-h-[24rem] sm:min-h-[28rem] md:min-h-[32rem] lg:min-h-[30rem] 
                flex flex-col justify-between relative overflow-hidden border border-zinc-700/50
                ${hover ? "hover:bg-gradient-to-br hover:from-violet-600 hover:to-purple-700" : "hover:bg-zinc-700/60"}
                transition-all duration-300 group
            `}
        >
            {/* Background Glow Effect */}
            <div className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-500 ${hover ? "bg-gradient-to-br from-violet-400 to-purple-600" : "bg-gradient-to-br from-blue-400 to-cyan-600"
                } blur-3xl -z-10`} />

            {/* Top Section */}
            <div className='w-full'>
                <div className='w-full flex justify-between items-center mb-4 sm:mb-6'>
                    <h3 className='text-sm sm:text-base font-medium text-white/80 uppercase tracking-wider'>
                        {header}
                    </h3>
                    <motion.div
                        whileHover={{ rotate: -45, scale: 1.1 }}
                        transition={{ duration: 0.2 }}
                        className='p-2 rounded-full bg-white/10 group-hover:bg-white/20 transition-colors duration-300'
                    >
                        <LuArrowRight className='w-4 h-4 sm:w-5 sm:h-5 text-white' />
                    </motion.div>
                </div>
                <h2 className='text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold leading-tight text-white mb-4'>
                    {title}
                </h2>
                {description && (
                    <p className='text-sm sm:text-base text-white/70 leading-relaxed'>
                        {description}
                    </p>
                )}
            </div>

            {/* Bottom Section */}
            <div className='down w-full mt-auto'>
                <h3 className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold tracking-tighter leading-none text-white/20 mb-4'>
                    {header.split(' : ')[1] || header}
                </h3>

                <div className='flex flex-col sm:flex-row items-start sm:items-center gap-4'>
                    {start && (
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className='rounded-full py-2.5 sm:py-3 px-6 sm:px-8 bg-white text-black font-semibold hover:bg-white/90 transition-all duration-200 shadow-lg hover:shadow-xl'
                        >
                            Get Started
                        </motion.button>
                    )}

                    {para && (
                        <p className='text-xs sm:text-sm text-white/60 font-medium leading-relaxed max-w-xs'>
                            Discover insights, case studies, and behind-the-scenes content from our creative process.
                        </p>
                    )}
                </div>
            </div>
        </motion.div>
    )
}

export default Card