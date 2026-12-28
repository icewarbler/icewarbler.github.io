"use client";

import Image from "next/image";
import React from "react";
import { useState } from "react";
import StickyHeader from '@/components/StickyHeader'

type BoxProps = {
  children?: React.ReactNode;
  className?: string;
};

type ProjectProps = {
  title: string;
  description: string;
  tools: string;
  image: string;
  children?: React.ReactNode;
};

function Project({title, description, tools, image, children }: ProjectProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="border-b border-gray-300 py-4">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center gap-6 text-left"
      >
        <div className="flex items-center gap-4 shrink-0">
            <span className="text-2xl text-center w-6">
                {expanded ? "-" : "+"}
            </span>
            <Image 
                src={image}
                alt={title}
                width={160}
                height={120}
                className="rounded-md w-40 h-30 object-cover"
            />
        </div>
        <div className="flex flex-col w-[500px]">
          <h2 className="text-xl font-semibold">{title}</h2>
          <p className="text-sm text-gray-600">{description}</p>
          <br />
          <p className="text-sm text-gray-600"><b>Tools:</b> <i>{tools}</i></p>
        </div>
      </button>

      {expanded && (
        <div className="mt-4 p-4 bg-gray-100 rounded-md">
          {children}
        </div>
      )}
    </div>
  );
} 

function Box({ children, className = "" }: BoxProps) {
  return (
    <div className={`bg-gray-200 border border-gray-400 rounded-md p-4 shadow-md ${className}`}>
      {children}
    </div>
  );
}

export default function Home() {
  return (
    <>
    <StickyHeader />
    <div className="max-w-7xl mx-auto px-4"> 
        {/* <div className="font-sans grid p-8 pb-20 gap-16 h-screen w-full">
        <main className="col-span-full flex flex-col gap-[32px] h-full">
            <Box className="h-full w-full break-words overflow-y-auto"> */}
        <div className="font-sans flex flex-col p-8 sm:p-20 min-h-screen w-full">
        <main className="flex flex-col flex-1 gap-8 min-h-0">
            <Box className="w-full flex-1 min-h-0 break-words overflow-y-auto">
                <h1 className="text-4xl font-bold">What I&apos;ve Done, Where I&apos;m At, and What I Want to Achieve</h1>
                <br />
                <p>
                As you can probably tell from my website, I don&apos;t vibecode my work or my art. 
                In my final year of university, I sat behind many students who simply copy and pasted homework responses from ChatGPT during lectures.
                I don&apos;t mean to judge them or say how you should or shouldn&apos;t do things, just
                that you gotta know at least the basics before using AI. I started university in 2019,
                and took a 2 year gap from 2022-2023 to work full-time and save up money. I spent my formative university
                years not having access to LLMs. 
                Although I use AI for things like data processing (like in my PvP simulator) and generating test cases, 
                I do <b>not</b> depend on AI for my projects. My usage of AI is solely to expedite tedious tasks.
                </p>
                <br />
                <p>Computer science courses I took in university include (in order):</p>
                <ul className="list-disc pl-6">
                    <li>Discrete Structures</li>
                    <li>Data Structures</li>
                    <li>Computer Architecture</li>
                    <li>System Programming</li>
                    <li>Numerical Analysis</li>
                    <li>Database Systems</li>
                </ul>

                <br />

                <p>Math and physics courses include (also in order):</p>
                <ul className="list-disc pl-6">
                    <li>Differential Equations</li>
                    <li>Linear Algebra</li>
                    <li>Relativity and Math Applications</li>
                    <li>Classical Mechanics I/II</li>
                    <li>Electronic Circuits Lab</li>
                    <li>Electromagnetic Fields I/II</li>
                    <li>Thermal and Statistical Physics</li>
                    <li>Quantum Physics I/II</li>
                </ul>

                <br />

                <p>
                With all that out of the way, I wanted to talk a little more about my work.
                </p>
                <br />
                <Project
                  title="Numerical Optimization Benchmark"
                  description="Comparing optimization algorithms across mathematical functions in python"
                  tools="Python, NumPy, Matplotlib"
                  image="/quadratic_nm_plot.png"
                >
                  <p>
                    My first project out of university was my algorithmic benchmark analysis, which was designed to be a fun tiny project demonstrating the effectiveness of various algorithms on a few benchmark functions. 
                    I implemented these algorithms using a combination of textbooks and code I had leftover from school, 
                    and visualized all the data in python. As I said, this project is very small, but that was always the intention. 
                    Perhaps in the future I&apos;ll add more algorithms to it, but for now it stands as is.
                  </p>
                </Project>
                <Project
                  title="Physics Simulation"
                  description="A physics simulation rendered with C++ and OpenGL; math with C"
                  tools="C, C++, OpenGL"
                  image="/physicssim.jpg"
                >
                  <p>
                    The next project I created — after going through a small variety of projects-I-got-bored-of-before-finishing — 
                    was a physics simulation using C to generate the physics data, and C++ to generate the graphics. 
                    While initially it was <i>only</i> a physics engine, it progressed into a more interactive game-like simulation, 
                    where the user could control a character in a 3D environment. 
                    The graphics took about 4 days of working constantly and reading tutorials to get correct. 
                    I coded this in WSL, so it doesn&apos;t work flawlessly on typical windows; I do use Linux on my desktop PC, 
                    but I coded most of it on my Windows laptop. 
                    I want to return to this project more in the future to add features and different simulations, 
                    but lately I&apos;ve been working more on my PvP simulator.
                  </p>
                </Project>
                <Project
                  title="PvP Simulator"
                  description="A turn-based Player versus Player simulator created in python"
                  tools="Python, Pytest, JSON, Selenium/Playwright"
                  image="/pvpsim.jpg"
                >
                  <p>
                    My PvP simulator is a turn-based player-versus-player simulator based on the virtual card game Wizard101. 
                    Initially intended to be a Wizard101 clone, 
                    I quickly realized that the scope of that was much too broad and that development of such a project would take years 
                    and more people than just myself; there&apos;s a reason the development team behind the inspiration is a team 
                    and not a singular guy in a room coding all night long. The code desing is object-oriented, 
                    and while I could have used C++, I chose to use python for ease of parsing JSON files.
                  </p>
                  <br />
                  <p>
                  Speaking of JSON files, I parsed the data for my simulator initially by hand with the aid of AI. 
                  Eventually, I began using SeleniumBase as a browser simulator to scrape the Wizard101 wiki for spell data automatically, 
                  parsing the HTML with regex. This second approach was MUCH faster, 
                  though it did have some overhead in that programming it took about a day. 
                  Of course, it would be impossible to make all regex code perfect since the Wizard101 wiki is not standardized, 
                  so if a spell fails to parse correctly, I ditched the spell entirely. 
                  </p>
                  <br />
                  <p>
                  In my simulator, I used pytest to run unit tests on various spell features and gambits. 
                  Additionally, my effects system is polymorphic, and each effect class inherits features from a parent. 
                  My code allows the user to choose from a pre-defined match (data gotten from a JSON file),
                  or a user-controlled match. I plan to one day implement an AI that the user can play against here, 
                  or at least run a Monte Carlo Tree Search (MCTS) simulation for automation. 
                  </p>
                </Project>
                <Project
                  title="RAG Pipeline"
                  description="Retrieval-augmented QA over arXiv quant-ph papers"
                  tools="Python, Hugging Face, PyTorch, JSONL, FAISS"
                  image="/pvpsim.jpg"  
                >
                <p>
                  My most recent project is a RAG pipeline. 
                  After seeing how much AI has dominated the computer science industry in the past year, 
                  I wanted to dip my toes in. I&apos;ve been reading data from the quantum physics section on arXiv using their API 
                  and parsing it using PyMuPDF. I chunked, embedded, and indexed the text using a text embedding model and FAISS so that I could feed it to an AI later. 
                </p>
                </Project>
                <br />
                <p>
                  There&apos;s a few more projects here I haven&apos;t mentioned — this website, an nbody optimizer, a linux shell — but those aren&apos;t as developed
                  as my other projects mentioned here.
                </p>
                <br />
                <p>
                  Although working on projects for the past year and a half since I graduated from university has been fun, 
                  it hasn&apos;t been all that fulfilling. Now, I&apos;m looking to bring my skills to an established company or start-up that is 
                  looking for someone who knows what they&apos;re doing and can work well on a team.
                </p>
                <br />
                <p>
                  If you&apos;re interested in hiring or commissioning me for technical work, my email is beaumagro@gmail.com. 
                  I should get back to you within 24 hours, provided it&apos;s not a holiday. 
                </p>
            </Box>
        </main>
        </div>
    </div>
    </>
  );
}
