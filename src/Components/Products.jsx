import React, { useState } from 'react'
import Product from './Product'
import { motion } from "motion/react"

import arqitel from "../../public/videos/arqitel.webm"
import ttr from "../../public/videos/ttr.webm"
import yir from "../../public/videos/yir.webm"
import yahoo from "../../public/videos/yahoo.webm"

const Products = () => {


    const products = [
        {
            title: "Arqitel",
            description:
                "With a continuous 3D animation, we showcase Arqitel approach and show how migration data translates into real estate.",
            live: true,
            case: false,
            gradient: "bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500"
        },
        {
            title: "TTR",
            description:
                "We've created an interactive site using generative AI to allow users to engage with our thinking about Ai, industry trends and design.",
            live: true,
            case: false,
            gradient: "bg-gradient-to-br from-orange-500 via-red-500 to-pink-600"
        },
        {
            title: "YIR 2022",
            description:
                "Our second year was filled with great events, exciting projects, awards and amazing people - so we made another showcase to celebrate.",
            live: true,
            case: true,
            gradient: "bg-gradient-to-br from-green-500 via-teal-500 to-blue-600"
        },
        {
            title: "Yahoo!",
            description:
                "We enhanced the New York Fashion Week, by creating a fully digital AR fashion experience for Yahoo and Maisie Wilen, featuring holographic 3D models and an integrated web shop.",
            live: true,
            case: true,
            gradient: "bg-gradient-to-br from-yellow-400 via-orange-500 to-red-600"
        },
    ]

    const [position, setPosition] = useState(0);
    const [activeProduct, setActiveProduct] = useState(-1);


    const mover = (index) => {
        setPosition(index * 20)
        setActiveProduct(index)
    }

    const handleMouseLeave = () => {
        setActiveProduct(-1)
    }


    return (
        <div className='mt-16 sm:mt-20 md:mt-24 lg:mt-32 relative'>
            {products.map((product, index) => (
                <Product
                    key={index}
                    product={product}
                    mover={mover}
                    count={index}
                    isActive={activeProduct === index}
                    onMouseLeave={handleMouseLeave}
                />
            ))}

            {/* Video Window - Hidden on mobile, visible on tablet and desktop */}
            <div className='hidden md:block w-full h-full absolute top-0 pointer-events-none'>
                <motion.div
                    initial={{ y: position, x: "-50%" }}
                    animate={{ y: position + `rem` }}
                    transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.6 }}
                    className="window absolute w-[20rem] h-[12rem] md:w-[25rem] md:h-[15rem] lg:w-[30rem] lg:h-[20rem] left-[50%] md:left-[60%] lg:left-[44%] overflow-hidden rounded-lg"
                >
                    <motion.div
                        animate={{ y: -position * 20 + `rem` }}
                        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
                        className="w-full h-full bg-zinc-900 flex items-center justify-center"
                    >
                        {position === 0 && (
                            <video
                                autoPlay
                                muted
                                loop
                                className="w-full h-full object-cover"
                            >
                                <source src={arqitel} type="video/webm" />
                                Your browser does not support the video tag.
                            </video>
                        )}
                    </motion.div>

                    <motion.div
                        animate={{ y: -position + `rem` }}
                        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        <video
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                        >
                            <source src={ttr} type="video/webm" />
                            Your browser does not support the video tag.
                        </video>
                    </motion.div>

                    <motion.div
                        animate={{ y: -position + `rem` }}
                        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        <video
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                        >
                            <source src={yir} type="video/webm" />
                            Your browser does not support the video tag.
                        </video>
                    </motion.div>

                    <motion.div
                        animate={{ y: -position + `rem` }}
                        transition={{ ease: [0.76, 0, 0.24, 1], duration: 0.5 }}
                        className="w-full h-full flex items-center justify-center"
                    >
                        <video
                            autoPlay
                            muted
                            loop
                            className="w-full h-full object-cover"
                        >
                            <source src={yahoo} type="video/webm" />
                            Your browser does not support the video tag.
                        </video>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    )
}

export default Products