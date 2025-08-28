import React from 'react'

const NavBar = () => {
    return (
        <nav className="flex items-center justify-around bg-gradient-to-r from-blue-500 to-blue-700 px-8 py-4 shadow-md">
            {/* Logo */}
            <div className="text-2xl font-extrabold tracking-wide">
                Pass<span className="text-white">OP</span>
            </div>

            {/* Github Icon */}
            <div>
                <a
                    href="https://github.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center bg-white px-4 py-1 rounded-md shadow-md hover:bg-gray-100 transition"
                >
                    <img
                        src="icons/github.png"
                        alt="GitHub"
                        className="w-6 h-6 mr-2"
                    />
                    <span className="text-gray-700 font-medium">GitHub</span>
                </a>
            </div>

        </nav>



    )
}

export default NavBar
