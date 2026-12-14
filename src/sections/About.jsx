import { useRef } from "react";
import Card from "../components/Card";
import { Globe } from "../components/globe";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";



const About = () => {
  const grid2Container = useRef();
  return (
    <section className="c-space section-spacing" id="about">
      <h1 className="text-heading">About Me</h1>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[18rem] mt-12">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="assets/coding-pov.webp"
            alt=""
            className="absolute scale-[1.75] -right-[5rem] -top-[1rem] md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <img
              src="/assets/moksh-kulshrestha.jpg"
              alt="Moksh Kulshrestha, AI/ML Engineer"
              width="400"
              height="400"
              className="object-cover object-top mb-3 border-2 rounded-full shadow-lg size-16 md:size-20 border-white/20"
            />
            <p className="headtext">Hi, I&apos;m Moksh Kulshrestha</p>
            <p className="subtext">
              AI/ML Engineer building agentic AI, RAG & on-device ML systems. 🏆 Top 8 at RAKSHAM (IIT Delhi x Amazon), invited to Amazon Smbhav 2026 | 1st Place GenAI Hackathon, IIT Bhubaneswar | B.E. CS (AI & SE) @ Chitkara Univ (CGPA 9.11/10).
            </p>
          </div>
          <div className="absolute inset-x-0 pointer-evets-none -bottom-4 h-1/2 sm:h-1/3 bg-gradient-to-t from-indigo" />
        </div>
        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            {/* Decorative backdrop behind the draggable pills — kept faint so it doesn't read as broken text */}
            <p
              aria-hidden="true"
              className="absolute text-5xl font-bold tracking-tight text-center pointer-events-none select-none text-white/[0.06]"
            >
              AI & ML CRAFT
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="PyTorch"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="LangChain"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="GraphRAG"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Python"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="Neo4j"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "30deg", top: "70%", left: "70%" }}
              text="FastAPI"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "70%", left: "25%" }}
              text="Docker"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "5%", left: "10%" }}
              text="React"
              containerRef={grid2Container}
            />
          </div>
        </div>
        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[50%]">
            <p className="headtext">Location & Remote</p>
            <p className="subtext">
              Based in Rajpura / Punjab, India — open to remote AI/ML engineering roles worldwide 🌍
            </p>
          </div>
          <figure className="absolute left-[30%] top-[10%]">
            <Globe />
          </figure>
        </div>
        {/* Grid 4 */}
        <div className="grid-special-color grid-4">
          <div className="flex flex-col items-center justify-center gap-4 size-full">
            <p className="text-center headtext">
              Do you want to build intelligent AI systems together?
            </p>
            <CopyEmailButton />
          </div>
        </div>
        {/* Grid 5 */}
        <div className="grid-default-color grid-5">
          <div className="z-10 w-[50%]">
            <p className="headtext">Core Stack</p>
            <p className="subtext">
              Specialized in PyTorch, LangChain, MCP & multi-agent systems, Neo4j GraphRAG, FastAPI, React, Docker, Azure, and modern full-stack web architectures.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-9 w-full h-full start-[50%] md:scale-125">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
