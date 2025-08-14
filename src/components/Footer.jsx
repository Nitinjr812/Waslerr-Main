import React from 'react'
import { Music } from 'lucide-react'

const Footer = () => {
    return (
        <>
            <footer className="bg-black border-t border-gray-800 py-8 sm:py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
                        <div className="col-span-2 md:col-span-1">
                            <div className="flex items-center space-x-2 mb-4">

                                <span className="text-lg sm:text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                                    Waslerr
                                </span>
                            </div>
                            <p className="text-gray-400 text-sm sm:text-base">Original music created with passion and shared with the world.</p>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Quick Links</h4>
                            <div className="space-y-2">
                                <a href="/" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Home</a>
                                <a href="/music" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Music</a>
                                <a href="/auth" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Auth</a>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Support</h4>
                            <div className="space-y-2">
                                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Downloads</a>
                                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">FAQ</a>
                                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Refunds</a>
                                <a href="#" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Account</a>
                            </div>
                        </div>

                        <div>
                            <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">Connect</h4>
                            <div className="space-y-2">
                                <a href="https://www.youtube.com/channel/UCvzLqG23gtlaAImAM7twxkw" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">YouTube</a>
                                <a href="https://www.instagram.com/waslerr.fields/" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Instagram</a>
                                <a href="https://discord.com/invite/EXZdu5djAd" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Discord</a>
                                <a href="https://www.patreon.com/WaslerrFields" className="text-gray-400 hover:text-purple-400 transition-colors duration-300 block text-sm sm:text-base">Patreon</a>
                            </div>
                        </div>
                    </div>

                    <div className="border-t border-gray-800 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-gray-400">
                        <p className="text-sm sm:text-base">&copy; {new Date().getFullYear()} WaslerrFields. All rights reserved.</p>
                    </div>
                </div>
            </footer>
        </>
    )
}

export default Footer