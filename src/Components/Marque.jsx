import React from 'react'
import { motion } from "framer-motion"


const Marque = ({ imagesUrl, direction }) => {
    return (
        <div className="flex w-full overflow-hidden">
            {/* First set of images */}
            <motion.div
                initial={{ x: direction === "left" ? "0" : "-100%" }}
                animate={{ x: direction === "left" ? "-100%" : "0" }}
                transition={{ ease: "linear", duration: 25, repeat: Infinity }}
                className="flex flex-shrink-0 items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20  py-4 sm:py-6  pr-8 sm:pr-12 md:pr-16 lg:pr-20 xl:pr-24"
            >
                {imagesUrl.map((url, index) => (
                    <div
                        key={index}
                        className="relative group"
                    >
                        <img
                            src={url}
                            alt={`Brand logo ${index + 1}`}
                            className="w-[12vw] sm:w-[10vw] md:w-[9vw] lg:w-[8vw] xl:w-[7vw] h-auto object-contain filter brightness-75 hover:brightness-100 transition-all duration-300 group-hover:scale-110"
                            loading="lazy"
                        />

                        {/* Subtle glow effect on hover */}
                        <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                    </div>
                ))} 
            </motion.div>

            {/* Duplicate set for seamless loop */}
            <motion.div
                initial={{ x: direction === "left" ? "0" : "-100%" }}
                animate={{ x: direction === "left" ? "-100%" : "0" }}
                transition={{ ease: "linear", duration: 25, repeat: Infinity }}
                className="flex flex-shrink-0 items-center gap-8 sm:gap-12 md:gap-16 lg:gap-20 xl:gap-24 py-4 sm:py-6 md:py-8 pr-8 sm:pr-12 md:pr-16 lg:pr-20 xl:pr-24"
            >
                {imagesUrl.map((url, index) => (
                    <div
                        key={`duplicate-${index}`}
                        className="relative group"
                    >
                        <img
                            src={url}
                            alt={`Brand logo ${index + 1} duplicate`}
                            className="w-[12vw] sm:w-[10vw] md:w-[9vw] lg:w-[8vw] xl:w-[7vw] h-auto object-contain filter brightness-75 hover:brightness-100 transition-all duration-300 group-hover:scale-110"
                            loading="lazy"
                        />
                        {/* Subtle glow effect on hover */}
                        <div className="absolute inset-0 bg-white/5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10 blur-xl" />
                    </div>
                ))}
            </motion.div>
        </div>
    )
}


export default Marque