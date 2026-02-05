import React from 'react'
import {Search } from 'lucide-react';
import Image from 'next/image';
const Maincontent = () => {
  return (
    <div className='dark:bg-slate-50 text-gray-800 mt-4 p-4 min-h-[calc(100vh-88px)]
 '>
        <div className='grid grid-cols-4 gap-10'>
            <div >
                <div className='flex gap-2 justify-between '>
                <h1 className='text-2xl font-bold'>Messages</h1>
                            <Search className=''/>
                 </div>           
                            <div className='overflow-x-scroll w-full mt-1.5 scroll-container'>
                                <span className='p-1'>All_Messages</span>
                                <span className='p-1'>Unread</span>
                                <span className='p-1'>Favourites</span>
                                <span className='p-1'>Work</span>
                                <span className='p-1'>Friends</span>
                                <span className='p-1'>Famiely</span>
                            </div>

<div className="flex items-center gap-3 px-4 py-3 hover:bg-gray-100 dark:hover:bg-gray-800 cursor-pointer">

  {/* Avatar */}
  <Image
    src="/avatar.jpg"
    alt="avatar"
    width={40}
    height={40}
    className="rounded-full shrink-0"
  />

  {/* Main Content */}
  <div className="flex-1 min-w-0">
    <h2 className="font-medium text-sm text-gray-900 dark:text-gray-100">
      loay adel
    </h2>
    <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
      Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere, expedita.
    </p>
  </div>

  {/* Meta */}
  <div className="flex flex-col items-end gap-1 text-xs text-gray-400">
    <span>09:15 AM</span>
    <span className="bg-indigo-500 text-white rounded-full px-2 leading-5">
      4
    </span>
  </div>

</div>



            </div>
            <div className=' bg-red-400 col-span-3 min-h-full rounded-2xl p-4'>
                hi
            </div>
        </div>
    </div>
  )
}

export default Maincontent