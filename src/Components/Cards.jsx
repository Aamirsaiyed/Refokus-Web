import React from "react"
import Card from "./Card"

const Cards = () => {
    const content = [
        {
            header: "Up Next : News",
            title: "Insights and behind the scenes",
            description: "Stay updated with our latest projects, insights, and creative process through our news section."
        },
        {
            header: "Get In Touch",
            title: "Let's get to it, together.",
            description: "Ready to start your next project? Let's collaborate and create something amazing."
        },
    ]

    return (
        <section className="w-full py-12 sm:py-16 md:py-20 lg:py-24">
            <div className="max-w-screen-xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className="text-center mb-8 sm:mb-12 md:mb-16">
                    <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                        What's Next?
                    </h2>
                    <p className="text-lg sm:text-xl text-white/70 max-w-2xl mx-auto">
                        Explore our latest updates or get started on your project
                    </p>
                </div>

                {/* Cards Container */}
                <div className="flex flex-col lg:flex-row gap-4 sm:gap-6 md:gap-8">
                    <Card
                        width={"lg:basis-1/3"}
                        start={false}
                        para={true}
                        hover={false}
                        header={content[0].header}
                        title={content[0].title}
                        description={content[0].description}
                    />
                    <Card
                        width={"lg:basis-2/3"}
                        start={true}
                        para={false}
                        hover={true}
                        header={content[1].header}
                        title={content[1].title}
                        description={content[1].description}
                    />
                </div>
            </div>
        </section>
    )
}

export default Cards