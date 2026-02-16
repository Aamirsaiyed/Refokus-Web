import React, { useState } from "react"
import { Link } from "react-router-dom"
import Button from "./Button"

const Navbar = () => {
    const [open, setOpen] = useState(false)

    return (
        <nav className="w-full bg-zinc-900 border-b border-zinc-700 relative">
            <div className="max-w-screen-xl mx-auto px-6 py-5 flex items-center">

                {/* Logo */}
                <div className="w-24 shrink-0">
                    <img src="/refokus_logo.svg" className="w-full" />
                </div>

                {/* Desktop Links */}
                <ul className="ml-20 hidden md:flex items-center gap-8 text-sm">

                    {["Home", "About", "Contact"].map(link => (
                        <li key={link}>
                            <Link
                                to={`/${link.toLowerCase()}`}
                                className="hover:text-zinc-300 transition"
                            >
                                {link}
                            </Link>
                        </li>
                    ))}

                    <span className="w-px h-5 bg-zinc-600" />

                    <li>
                        <Link to="/news" className="hover:text-zinc-300 transition">
                            News
                        </Link>
                    </li>

                </ul>

                {/* Desktop Button */}
                <div className="ml-auto hidden md:block">
                    <Button text="Get Started" />
                </div>

                {/* Mobile Toggle */}
                <button
                    onClick={() => setOpen(!open)}
                    className="ml-auto md:hidden text-xl"
                >
                    {open ? "✕" : "☰"}
                </button>
            </div>

            {/* Mobile Menu (smooth + premium) */}
            <div
                className={`md:hidden absolute w-full bg-zinc-900 border-t border-zinc-700 overflow-hidden transition-all duration-300
        ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
            >
                <ul className="px-6 py-6 space-y-4 text-sm">

                    {["Home", "About", "Contact", "News"].map(link => (
                        <li key={link}>
                            <Link
                                to={`/${link.toLowerCase()}`}
                                className="block hover:text-zinc-300 transition"
                                onClick={() => setOpen(false)}
                            >
                                {link}
                            </Link>
                        </li>
                    ))}

                    <div className="pt-4">
                        <Button text="Get Started" />
                    </div>

                </ul>
            </div>
        </nav>
    )
}

export default Navbar
