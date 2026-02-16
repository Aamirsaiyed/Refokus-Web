import React from 'react'
import Button from './button'
import { motion } from "motion/react"


const Product = ({ product, mover, count, isActive, onMouseLeave }) => {
    return (
        <div className='w-full py-8 sm:py-12 md:py-16 lg:py-20 min-h-[16rem] sm:min-h-[18rem] md:min-h-[20rem] text-white relative overflow-hidden '>
            {/* Animated Gradient Background */}
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                    opacity: isActive ? 1 : 0,
                    scale: isActive ? 1 : 0.8,
                    rotate: isActive ? [0, 2, -2, 0] : 0
                }}
                transition={{
                    duration: 0.6,
                    ease: [0.76, 0, 0.24, 1],
                    rotate: {
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }
                }}
                className={`absolute inset-0 ${product.gradient} opacity-20`}
            />

            {/* Animated particles/dots effect */}
            {isActive && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="absolute inset-0 overflow-hidden"
                >
                    {[...Array(6)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{
                                x: Math.random() * 100 + '%',
                                y: Math.random() * 100 + '%',
                                scale: 0
                            }}
                            animate={{
                                scale: [0, 1, 0],
                                opacity: [0, 0.6, 0]
                            }}
                            transition={{
                                duration: 2 + Math.random() * 2,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                                ease: "easeInOut"
                            }}
                            className={`absolute w-2 h-2 rounded-full ${product.gradient} blur-sm`}
                        />
                    ))}
                </motion.div>
            )}

            <div
                onMouseEnter={() => mover(count)}
                onMouseLeave={onMouseLeave}
                className='w-full max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex flex-col lg:flex-row items-start lg:items-center justify-between relative z-10 space-y-6 lg:space-y-0'
            >
                <motion.h2
                    animate={{
                        scale: isActive ? 1.05 : 1,
                        textShadow: isActive ? "0 0 20px rgba(255,255,255,0.5)" : "none"
                    }}
                    transition={{ duration: 0.3 }}
                    className='text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl capitalize font-medium leading-tight'
                >
                    {product.title}
                </motion.h2>
                <motion.div
                    animate={{
                        scale: isActive ? 1.02 : 1,
                        x: isActive ? 10 : 0
                    }}
                    transition={{ duration: 0.3 }}
                    className='w-full lg:w-1/3 space-y-4 lg:space-y-6'
                >
                    <p className='text-sm sm:text-base md:text-lg text-white/80 leading-relaxed'>
                        {product.description}
                    </p>
                    <div className='flex flex-col sm:flex-row gap-3 sm:gap-4'>
                        {product.live && <Button text="Live Demo" />}
                        {product.case && <Button text="Case Study" />}
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default Product