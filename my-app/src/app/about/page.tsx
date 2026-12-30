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
        className="w-full flex flex-col md:flex-row items-center gap-6 text-left"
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
        <div className="flex flex-col w-full min-w-0">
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
                  At university, I specialized in computational physics as my subdiscipline. As consequence, I took <i>many</i> math as well
                  as computer science courses. Here&apos;s some of the courses I&apos;ve taken, in chronological order:
                </p>
                <br />
                <div className="w-full overflow-x-auto">
                  <table className="w-full lg:w-3/4 mx-auto border border-black">
                    <thead>
                      <tr className="border-b border-black">
                        <th className="px-4 py-3 text-center border-r border-black">Computer Science</th>
                        <th className="px-4 py-3 text-center">Physics/Math</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <td className="px-4 py-3 text-center border-r border-black">Discrete Structures</td>
                        <td className="px-4 py-3 text-center">Differential Equations</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-center border-r border-black">Data Structures</td>
                        <td className="px-4 py-3 text-center">Linear Algebra</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-center border-r border-black">Computer Architecture</td>
                        <td className="px-4 py-3 text-center">Relativity and Math Applications</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-center border-r border-black">System Programming</td>
                        <td className="px-4 py-3 text-center">Classical Mechanics I/II</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-center border-r border-black">Numerical Analysis</td>
                        <td className="px-4 py-3 text-center">Electromagnetic Fields I/II</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 text-center border-r border-black">Database Systems</td>
                        <td className="px-4 py-3 text-center">Thermal and Statistical Physics</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 border-r border-black"></td>
                        <td className="px-4 py-3 text-center">Electronic Circuits Lab</td>
                      </tr>
                      <tr>
                        <td className="px-4 py-3 border-r border-black"></td>
                        <td className="px-4 py-3 text-center">Quantum Physics I/II</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <br />

                <p>
                With that out of the way, I wanted to talk a little more about my work.
                </p>
                <br />
                <p>
                As you can probably tell from my website, I don&apos;t vibecode my work or my art. 
                In my final year of university, I sat behind many students who simply copy and pasted homework responses from ChatGPT during lectures.
                I don&apos;t mean to judge or say how you should or shouldn&apos;t do things, just
                that you have to know what you&apos;re coding. I started university in 2019,
                and took a 2 year gap from 2021-2023 to work full-time and save up money. I spent my formative university
                years not having access to LLMs. 
                Although I use AI for things like data processing (like in my PvP simulator) and generating test cases, 
                I do <b>not</b> depend on AI for my projects. My usage of AI is solely to expedite tedious tasks.
                </p>
                <br />
                <p>
                  Below, I&apos;ve included a brief overview of some of my projects. Feel free to read through them to understand more about my thought
                  processes and design!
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
                  <br />
                  <p>
                    The optimization methods I used were Nelder-Mead, Conjudate Gradient, and BFGS. I learned about these algorithms and similar
                    ones in my numerical analysis course. Because I enjoyed that course so much, I wanted to expand upon what I had learned and create something
                    with it. Thus, I created this simple program that graphed how each method performs on three different
                    benchmark functions: Rosenbrock, Rastrigin, and Quadratic. These functions were pulled directly from the Wikipedia
                    page about optimization, and I tried to choose a good variety of functions that weren&apos;t too similar; for instance,
                    the quadratic function is convex (sometimes concave, in my code it was convex), and Rosenbrock/Rastrigin are both
                    non-convex.
                  </p>
                  <br />
                  <p>
                    For my use, convexity just meant that every local minimum is also a global minimum. 
                    Thus, if a gradient algorithm were to act on it, it would arrive relatively quickly at the correct answer.
                    In a non-convex function, a gradient algorithm might get stuck at suboptimal solutions (non-global minima). 
                  </p>
                  <br />
                  <p>
                    Rastrigin is a terrible, terrible function for gradient algorithms, including gradient descent. It has a ton of global minima, and as a result, works poorly with
                    my conjugate gradient algorithm. On the other hand, quadratic functions work great because of their convex nature.
                  </p>
                  <br />
                  <p>
                    The conditioning of each function was also accounted for in my analysis. A function is well-conditioned if it has a similar curvature in every direction, like a bowl. It is
                    ill-conditioned if it is more elongated, so to speak. In math world, we look at the eigenvalues of the Hessian to determine the conditioning, but this is beyond the scope of this explanation.
                    My quadratic function — x^2 + y^2 — is perfectly conditioned, as it is a perfect bowl shape. This means it plays nicely with all the optimization methods.
                    The Rosenbrock function is more like a valley. This is problematic and leads to poor conditioning. For Rosenbrock specifically, this means
                    conjugate gradient is slower, but BFGS can approximate the curvature and adapt, making it relatively effective.
                  </p>
                  <br />
                  <p>
                    Something perhaps unexpected is that the Rastrigin function is perfectly conditioned near local minima, having equal eigenvalues and a condition number of 1. But the condition number varies
                    depending on position, and it changes between the minima. I like Rastrigin specifically because its structure really tests an algorithm&apos;s ability to handle non-convex landscapes. All 3 of my optimization
                    methods could theoretically get stuck in a local minimum instead of the global one.
                  </p>
                  <br />
                  <p>
                    Basically: quadratic is the baseline, Rosenbrock tests how the method reacts to curvature, and Rastrigin tests how the method reacts to the introduction
                    of numerous local minima. This project was very fun for me to implement, and I hope I find the time to return and expand it more in the future.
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
                    I coded this in WSL; I do use Linux OS on my desktop PC, but I coded most of it on my Windows laptop. 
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
                    and more people than just myself; there&apos;s a reason the development team behind the inspiration is a <i>team</i> 
                    and not a singular guy in a room coding all night long. The code design is object-oriented, 
                    and while I could have used C++, I chose to use python for ease of parsing JSON files.
                  </p>
                  <br />
                  <p>
                  Speaking of JSON files, I parsed the data for my simulator initially by hand with the aid of AI. 
                  Eventually, I began using SeleniumBase as a browser simulator to scrape the Wizard101 wiki for spell data automatically, 
                  parsing the HTML with regex. This second approach was <b>much</b> faster, 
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
                  it hasn&apos;t been all that fulfilling. Now, I&apos;m looking to bring my skills to an established company or startup that is 
                  looking for someone who knows what they&apos;re doing and can work well on a team.
                </p>
                <br />
                <p>
                  If you&apos;re interested in hiring or commissioning me for technical work, my email is <b>beaumagro@gmail.com</b>. 
                  I should get back to you within 24 hours, provided it&apos;s not a holiday. 
                </p>
                <br />
                <p>
                  Thanks for reading through all that! I hope you have a great day today, and remember to get a proper amount of sleep.
                </p>
            </Box>
        </main>
        </div>
    </div>
    </>
  );
}
