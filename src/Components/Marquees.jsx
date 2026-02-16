import React from 'react'
import Marque from './Marque'


const Marquees = () => {
    const images = [
        [
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275e12177716cb3f2ea_basf.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d27505e3a120466b87aa_singularity.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275c2fcf540272672ef_intenseeye.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d27518bb52e4d642644e_bcgp.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d2756e8df24e52915c71_flowcode.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275e1d5aa08ccc379dd_ypo.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275909535ff431975cf_lavender.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2ce14e6c85b010c2e1e3c_Logo%20White%201.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d36963b956910ca67534_remind.svg",
        ],
        [
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275a4f001b08a4e28bc_weglot.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d2754882567001f1ee80_spotify.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275999da7719dc1fe2c_haufe.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d2759c8b021207af521b_yahoo.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d27565c41bb608f7f7c0_rainfall.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275ff2309d9d743ec75_doxel.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d2755ba681134c9d9b5c_mural.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275af18668cfbd759bc_webflow.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d2753d48394d8adeff14_rocket.svg",
            "https://assets-global.website-files.com/6334198f239547d0f9cd84b3/65b2d275f0442508aceaec02_accel.svg",
        ],
    ]

    return (
        <section className="py-12 sm:py-16 md:py-20 lg:py-24 mt-12 sm:mt-16 md:mt-20 w-full relative overflow-hidden">
            {/* Section Header */}
            <div className="text-center mb-8 sm:mb-12 md:mb-16 px-4">
                <h2 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium text-white/60 mb-2 sm:mb-4">
                    Trusted by Industry Leaders
                </h2>
                <div className="w-16 sm:w-20 md:w-24 h-0.5 bg-gradient-to-r from-transparent via-white/30 to-transparent mx-auto" />
            </div>

            {/* Gradient Overlays for smooth edge fade */}
            <div className="absolute left-0 top-0 w-16 sm:w-24 md:w-32 lg:w-40 h-full bg-gradient-to-r from-zinc-900 via-zinc-900/80 to-transparent z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 w-16 sm:w-24 md:w-32 lg:w-40 h-full bg-gradient-to-l from-zinc-900 via-zinc-900/80 to-transparent z-10 pointer-events-none" />


            {/* Marquee Rows */}
            <div className="space-y-4  md:space-y-6">
                {images.map((item, index) => (
                    <div key={index} className="relative"
                    >
                        {/* Row separator line */}
                        {index > 0 && (
                            <div className="absolute -top-2 sm:-top-3 md:-top-4 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
                        )}

                        <Marque
                            direction={index === 0 ? "left" : "right"}
                            imagesUrl={item}
                        />
                    </div>
                ))}
            </div>
        </section>
    )
}


export default Marquees