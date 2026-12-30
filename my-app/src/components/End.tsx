'use client'

import React from 'react'
import Image from "next/image";
import Link from 'next/link'

type BoxProps = {
  children?: React.ReactNode;
  className?: string;
};

function Box({ children, className = "" }: BoxProps) {
  return (
    <div className={`
      bg-gray-200/50 
      border border-gray-400 
      rounded-md 
      p-4 
      shadow-md 
      ${className}
    `}>
      {children}
    </div>
  );
}

function Arrow() {
  return (
    <svg
      className="arrow-icon"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path className="arrow-path" d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export default function End() {
  return (
     <div className="
      bg-white bg-center bg-cover 
      text-black 
      h-[500px] 
      py-10
    ">
            <Box className="
              flex flex-row 
              h-full  
              mx-auto 
              px-4 
              w-[80%] max-w-[1000px]
              overflow-x-auto
            ">
                <div className="
                  flex flex-col md:flex-row 
                  justify-start
                  items-start 
                  w-full
                ">
                    <div className="
                      order-2 md:order-1 
                      flex flex-col 
                      gap-4 
                      w-full min-w-0 md:max-w-[800px]  
                      px-2 md:px-0  
                      items-start 
                      text-start
                    ">
                        <h1 className="text-4xl font-bold">Videos (coming soon!)</h1>
                        <p className="text-base leading-relaxed">
                        My father&apos;s youtube videos — mostly ghost-hunting and cemetery exploration. 
                        </p>
                        <Link href="/videos" 
                          className="
                            inline-flex 
                            items-center 
                            gap-2 
                            bg-transparent hover:bg-blue-500 
                            text-blue-700 font-semibold hover:text-white 
                            py-2 px-4 
                            border border-blue-500 hover:border-transparent 
                            rounded
                        ">
                            Go to Videos 
                            <Arrow />
                        </Link>
                    </div>
                    <figure className="
                      order-1 md:order-2 
                      h-auto 
                      flex flex-col
                    ">
                        <Image
                            className="flex mr-[80px] w-80 h-auto"
                            src="/youtube-logo.jpg"
                            alt="Youtube Logo"
                            width={150}
                            height={150}
                            priority
                            unoptimized
                        />
                        
                    </figure>
                </div>
            </Box>
    </div>
  )
}