import React from 'react'
import { FaRegBookmark } from "react-icons/fa6";
import { FaRegBuilding } from "react-icons/fa";
import { FaGraduationCap } from "react-icons/fa6";
import { PiTelevisionFill } from "react-icons/pi";
import { FaTools } from "react-icons/fa";
import { FaRegHeart } from "react-icons/fa";

const Sidebar = (props) => {
  return (
    <div className={`md:h-[90vh] h-full md:w-[25vw] w-full rounded-2xl bg-gray-200 md:sticky fixed md:left-0 ${props.display} z-10 md:top-[8vh] transition duration-300 ease-in-out`}>
      <button onClick={() => props.func('all')} className='flex gap-5 m-4 items-center text-xl p-2 hover:bg-slate-300 rounded-2xl px-10 w-3/4'><FaRegBookmark />All Bookmarks</button>
      <button onClick={() => props.func('development')} className='flex gap-5 m-4 items-center text-xl p-2 hover:bg-slate-300 rounded-2xl px-10 w-3/4'><FaRegBuilding />Development</button>
      <button onClick={() => props.func('learning')} className='flex gap-5 m-4 items-center text-xl p-2 hover:bg-slate-300 rounded-2xl px-10 w-3/4'><FaGraduationCap />Learning</button>
      <button onClick={() => props.func('entertainment')} className='flex gap-5 m-4 items-center text-xl p-2 hover:bg-slate-300 rounded-2xl px-10 w-3/4'><PiTelevisionFill />Entertainment</button>
      <button onClick={() => props.func('tools')} className='flex gap-5 m-4 items-center text-xl p-2 hover:bg-slate-300 rounded-2xl px-10 w-3/4'><FaTools />Tools</button>
      <button onClick={() => props.func('favorites')} className='flex gap-5 m-4 items-center text-xl p-2 hover:bg-slate-300 rounded-2xl px-10 w-3/4'><FaRegHeart />Favourites</button>
    </div>
  )
}

export default Sidebar
