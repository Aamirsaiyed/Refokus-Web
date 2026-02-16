import React from "react"

const Footer = () => {
    return (
        <div className="w-full">
            <div className="max-w-screen-xl mx-auto py-6 sm:py-8 md:py-10 px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row gap-8 sm:gap-16 lg:gap-32">
                <div className="basis-full lg:basis-1/2">
                    <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-[11.5rem] font-semibold leading-none tracking-tight">
                        refokus.
                    </h1>
                </div>
                <div className="basis-full lg:basis-1/2 flex flex-col sm:flex-row gap-6 sm:gap-4">
                    <div className="basis-full sm:basis-1/3">
                        <h4 className="mb-6 sm:mb-8 md:mb-10 text-zinc-500 text-sm sm:text-base">Socials</h4>
                        {["Instagram", "Twitter", "LinkedIn"].map(
                            (item, index) => (
                                <a
                                    key={index}
                                    href={`#${item}`}
                                    className="block mt-2 text-zinc-600 text-sm sm:text-base hover:text-zinc-400 transition-colors"
                                >
                                    {item}
                                </a>
                            )
                        )}
                    </div>
                    <div className="basis-full sm:basis-1/3">
                        <h4 className="mb-6 sm:mb-8 md:mb-10 text-zinc-500 text-sm sm:text-base">Sitemaps</h4>
                        {["Home", "Work", "Careers", "Contact"].map(
                            (item, index) => (
                                <a
                                    key={index}
                                    href={`#${item}`}
                                    className="block mt-2 text-zinc-300 text-sm sm:text-base hover:text-white transition-colors"
                                >
                                    {item}
                                </a>
                            )
                        )}
                    </div>

                    <div className="basis-full sm:basis-1/2 flex flex-col items-start sm:items-end">
                        <p className="text-left sm:text-right text-sm sm:text-base leading-relaxed">
                            Refokus is pioneering digital agency driven by
                            design and empowered by technology.
                        </p>
                        <img
                            src="https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg"
                            alt="Refokus Logo"
                            className="w-20 sm:w-24 px-3 sm:px-4 py-2 sm:py-1 mt-6 sm:mt-8 bg-blue-600 rounded"
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Footer