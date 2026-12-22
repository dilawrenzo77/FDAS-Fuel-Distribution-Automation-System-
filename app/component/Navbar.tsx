import {Search, Globe, Bell, MessageSquareMore} from "lucide-react";
import Image from "next/image";
import Profile from "@/public/My_Photo.jpg";

export default function Navbar() {
    return <nav className="bg-white flex items-center justify-between border-b border-gray-400 p-3">
        <div className="flex items-center gap-1 text-xs sm:text-sm min-w-0">
            <p className="shrink-0">Home</p>
            <p className="text-gray-400 truncate">/ dashboard</p>
        </div>
        <div className="flex items-center gap-2">
            <div className="md:flex hidden items-center gap-2 rounded-full border border-gray-400 bg-white px-3 py-2 focus-within:ring-2 focus-within:ring-blue-500">
                <Search size={20} className="text-gray-500 shrink-0" />
                <input
                    type="text"
                    placeholder="your search query"
                    className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400 placeholder:text-xs"
                />
            </div>
            <div className="lg:flex hidden items-center gap-2 rounded-full px-3 py-2 border border-gray-400">
                <Globe size={15} className="text-gray-600"/>
                <p className="text-sm font-semibold text-gray-600">EN</p>
            </div>
            <div className="lg:flex hidden items-center gap-2 rounded-full p-2 border border-gray-400">
                <Bell size={15} className="text-gray-600"/>
            </div>
            <div className="lg:flex hidden items-center gap-2 rounded-full p-2 border border-gray-400">
                <MessageSquareMore size={15} className="text-gray-600"/>
            </div>
            <div className="h-6 w-px bg-gray-300 md:block hidden" />
            <div className="flex items-center gap-1.5">
                <Image src={Profile} alt="profile" width={25} height={25} className="rounded-sm" />
                <div className="flex flex-col items-start">
                    <p className="text-xs sm:text-sm font-semibold">Mbata Lawrence</p>
                    <p className="text-[0.6rem] sm:text-xs text-gray-600 truncate">Regional officer - Abuja</p>
                </div>
                <span></span>
            </div>
        </div>
    </nav>
};
