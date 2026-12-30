'use client'

import React from 'react'
import Image from "next/image";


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
      overflow-y-auto 
      shadow-md 
      ${className}
    `}>
      {children}
    </div>
  );
}

export default function Banner() {
  return (
    <div
      className="
        bg-center bg-cover 
        text-black 
        h-[500px] 
        py-10
        w-full
      "
      style={{ backgroundImage: "url('/lake_banner.jpg')" }}
    >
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
                  w-full min-w-0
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
                        <h1 className="text-4xl font-bold">Hi, I&apos;m Beau!</h1>
                        <p className="text-base leading-relaxed">
                        I&apos;m a recent graduate from UIUC, with a degree in engineering
                        physics and a minor in computer science. My favorite programming languages are python, C++,
                        and C, and I also love messing around with SQL queries. Beyond programming, I&apos;m really into
                        all types of visual art: drawing, oil painting, digital — pretty much everything! Thanks for visiting,
                        and have a nice stay :)
                        </p>
                    </div>
                    <figure className="
                      order-1 md:order-2
                      flex flex-col 
                      h-auto
                    ">
                        <Image
                            className="flex mr-[80px] w-80 h-auto"
                            src="/beau_birthday_2022_border.png"
                            alt="Beau"
                            width={150}
                            height={150}
                            priority
                            unoptimized
                        />
                        <figcaption className="text-center">
                          <i>Me circa 2022</i>
                        </figcaption>
                    </figure>
                </div>
            </Box>
    </div>
  )
}
