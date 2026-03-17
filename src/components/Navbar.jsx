import React from 'react'
import { CiSearch } from "react-icons/ci";
import { RxHamburgerMenu } from "react-icons/rx";
import { RxCross1 } from "react-icons/rx";

const Navbar = (props) => {
    return (
        <nav className='flex justify-between px-3 py-3 sticky top-0 bg-white w-full'>
            <div className='font-bold md:text-xl text-lg'>
                BOOKMARK MANAGER
            </div>
            <div className='relative md:block hidden'>
                <input className='rounded-2xl px-2 py-1 mx-7 border border-gray-400' type="text" placeholder='Search...' />
                <CiSearch className='absolute right-9 top-2'/>
            </div>
            <div onClick={props.func} className='md:hidden block text-xl'>
                {props.sidebarDisplay === '-left-full'
                    ? <RxHamburgerMenu />
                    : <RxCross1 />
                }
            </div>
        </nav>
    )
}

export default Navbar
