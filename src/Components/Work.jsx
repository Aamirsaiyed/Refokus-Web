import React from 'react'
import { useState } from 'react'
import { motion } from "motion/react"
import { useMotionValueEvent, useScroll } from "framer-motion"
const Work = () => {


    const [images, setImages] = useState([
        {
            url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef09178195ce0073e38f3_Refokus%20Tools-1.png",
            top: "40%",
            left: "50%",
            isActive: false,
        },
        {
            url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0accfe1b3e66bc55462_Refokus%20Tools.png",
            top: "46%",
            left: "44%",
            isActive: false,
        },
        {
            url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0acbc45cb2f4fc5c6b2_Yahoo.png",
            top: "38%",
            left: "59%",
            isActive: false,
        },
        {
            url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef092455ce2cf591e52d1_Rainfall.png",
            top: "50%",
            left: "52%",
            isActive: false,
        },
        {
            url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0ac7e7179d210dc41f0_Summon.png",
            top: "58%",
            left: "45%",
            isActive: false,
        },
        {
            url: "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/634ef0af108a465002975acd_Showcase%20Websites%20(1).png",
            top: "65%",
            left: "55%",
            isActive: false,
        },
    ]);

    const { scrollYProgress } = useScroll()

    scrollYProgress.on("change", (data) => {
        function showImages(arr) {
            setImages((prev) =>
                prev.map((item, index) =>
                    arr.indexOf(index) === -1
                        ? { ...item, isActive: false }
                        : { ...item, isActive: true }
                )
            )
        }

        switch (Math.floor(data * 100)) {
            case 0:
                showImages([])
                break
            case 2:
                showImages([0])
                break
            case 3:
                showImages([0, 1])
                break
            case 4:
                showImages([0, 1, 2])
                break
            case 6:
                showImages([0, 1, 2, 3])
                break
            case 7:
                showImages([0, 1, 2, 3, 4])
                break
        }
    })

    return (
        <section className="w-full overflow-hidden">
            <div className="max-w-screen-xl mx-auto sm:h-[] h-[80vh]  flex justify-center items-center relative">

                <h1 className="text-[42vw] sm:text-[34vw] lg:text-[30vw] leading-none font-normal tracking-tight select-none">
                    Work
                </h1>

                <div className="absolute top-0 w-full h-full pointer-events-none">
                    {images.map((elem, index) =>
                        elem.isActive && (
                            <img
                                key={index}
                                src={elem.url}
                                alt=""
                                className="absolute rounded-lg w-32 sm:w-40 md:w-52 lg:w-60 -translate-x-1/2 -translate-y-1 transition-all duration-300"
                                style={{
                                    top: elem.top,
                                    left: elem.left
                                }}
                            />
                        )
                    )}
                </div>

            </div>
        </section>

    )
}

export default Work
