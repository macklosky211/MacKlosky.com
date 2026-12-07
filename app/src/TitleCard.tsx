"use client"
import { useState } from "react";
import posthog from "posthog-js";
import Image from "next/image";
import { smoothScrollToElement } from "./highlights/softSnap";

export function TitleCard() {
    const [MacButtonText, setMacButtonText] = useState("Mac");
    const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*_=()[]{}<>?`~".split("");

    return (
        <>
            <section id="TitleCard" className="snap-start flex flex-col font-(--font-large) items-center justify-center h-svh bg-linear-to-b from-transparent from-5% to-surface-section text-hero-text cursor-default overflow-hidden">
                <style>
{`
.shift-in {
    animation: shift-in 2s ease-in-out forwards;
}
@keyframes shift-in {
  0% {
    opacity: 0.25;
    transform: translateY(-15px);
  }
  100% {
    opacity: 1;
    transform: translateY(0px);
  }
}
`}
                </style>
                <div className="shift-in">
                    <h1 className="flex justify-center text-center text-6xl max-sm:text-4xl font-bold">
                        Samuel&nbsp;
                        <button type="button" className="hover:underline underline-offset-4 duration-300 select-none cursor-pointer p-2 -m-2 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring"
                            onClick={() => {
                                posthog.capture('name_scrambler_clicked');

                                let iteration = 0;
                                const original_text = "Mac";
                                const current_text = MacButtonText.split("");
                                const max_iterations = 50;
                                const index_interval = (max_iterations / original_text.length);

                                const interval = setInterval(() => {
                                    const randomValues = current_text.map(
                                        (val, index) => {

                                            if (iteration >= index * index_interval) {
                                                return original_text[index];
                                            }

                                            return alphabet[Math.floor(Math.random() * alphabet.length)]
                                        }
                                    ).join("");

                                    setMacButtonText(randomValues);
                                    iteration += 1;

                                    if (iteration > max_iterations) {
                                        clearInterval(interval);
                                    }

                                }
                                    , 30);
                            }}>
                            {MacButtonText}
                        </button>
                        &nbsp;Klosky
                    </h1>
                    <h2 className="flex justify-center text-center text-4xl max-sm:text-2xl my-5 font-medium text-hero-muted">Software Engineer</h2>
                    <h2 className="flex justify-center text-center text-5xl max-sm:text-sm max-sm:space-x-1 space-x-5 flex-row text-hero-muted">
                        <a target="_blank" rel="noopener noreferrer" href="https://www.linkedin.com/in/samuelklosky/" className="hover:underline underline-offset-4 duration-300 group flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring space-x-2" 
                            onClick={() => posthog.capture('social_link_clicked', { platform: 'linkedin', url: 'https://www.linkedin.com/in/samuelklosky/' })}
                            >
                            <span className="flex flex-row text-3xl duration-300 overflow-hidden max-w-0 group-hover:max-w-xs max-sm:hidden transition-all ">
                                <span className="delay-50">i</span>
                                <span className="delay-60">n</span>
                                <span className="delay-70">/</span>
                                <span className="delay-80">S</span>
                                <span className="delay-90">a</span>
                                <span className="delay-100">m</span>
                                <span className="delay-110">u</span>
                                <span className="delay-120">e</span>
                                <span className="delay-130">l</span>
                                <span className="delay-140">K</span>
                                <span className="delay-150">l</span>
                                <span className="delay-160">o</span>
                                <span className="delay-170">s</span>
                                <span className="delay-180">k</span>
                                <span className="delay-190">y</span>
                            </span>
                            <Image
                                src="/images/InBug-White.png"
                                alt="LinkedIn Icon"
                                width={64}
                                height={64}
                                className="w-[1em] h-[1em] max-sm:h-[3em] max-sm:w-[3em] inline-block duration-300 hover:scale-110 active:scale-105"
                            />
                        </a>
                        
                        <a target="_blank" rel="noopener noreferrer" href="mailto:macklosky21@gmail.com" className="hover:underline underline-offset-4 duration-300 group flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring" 
                            onClick={() => posthog.capture('social_link_clicked', { platform: 'email', url: 'mailto:macklosky21@gmail.com' })}
                            >
                            <span className="flex flex-row text-3xl duration-300 overflow-hidden max-w-0 group-hover:max-w-xs max-sm:hidden transition-all ">
                                <span className="delay-50">M</span>
                                <span className="delay-60">a</span>
                                <span className="delay-70">c</span>
                                <span className="delay-80">K</span>
                                <span className="delay-90">l</span>
                                <span className="delay-100">o</span>
                                <span className="delay-110">s</span>
                                <span className="delay-120">k</span>
                                <span className="delay-130">y</span>
                                <span className="delay-140">2</span>
                                <span className="delay-150">1</span>
                            </span>
                            <Image
                                src="/images/mail_icon.svg"
                                alt="Email Icon"
                                width={64}
                                height={64}
                                className="w-[1em] h-[1em] max-sm:h-[3em] max-sm:w-[3em] inline-block delay-350 duration-300 group-hover:opacity-0 group-hover:w-0 group-hover:-translate-y-10 active:scale-105"
                            />
                            <span className="flex flex-row text-3xl duration-300 overflow-hidden max-w-0 group-hover:max-w-xs max-sm:hidden transition-all ">
                                <span className="delay-160">@</span>
                                <span className="delay-170">g</span>
                                <span className="delay-180">m</span>
                                <span className="delay-190">a</span>
                                <span className="delay-200">i</span>
                                <span className="delay-210">l</span>
                                <span className="delay-220">.</span>
                                <span className="delay-230">c</span>
                                <span className="delay-240">o</span>
                                <span className="delay-250">m</span>
                            </span>
                        </a>
                        
                        <a target="_blank" rel="noopener noreferrer" href="https://github.com/macklosky211/" className="hover:underline underline-offset-4 duration-300 group flex items-center rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring space-x-2" 
                            onClick={() => posthog.capture('social_link_clicked', { platform: 'github', url: 'https://github.com/macklosky211/' })}
                            >
                            <Image
                                src="/images/GitHub_Invertocat_White.svg"
                                alt="GitHub Icon"
                                width={64}
                                height={64}
                                className="w-[1em] h-[1em] max-sm:h-[3em] max-sm:w-[3em] inline-block duration-300 hover:scale-110 active:scale-105"
                            />
                            <span className="flex flex-row text-3xl duration-300 overflow-hidden max-w-0 group-hover:max-w-xs max-sm:hidden transition-all ">
                                <span className="delay-50">g</span>
                                <span className="delay-60">i</span>
                                <span className="delay-70">t</span>
                                <span className="delay-80">/</span>
                                <span className="delay-90">M</span>
                                <span className="delay-100">a</span>
                                <span className="delay-110">c</span>
                                <span className="delay-120">K</span>
                                <span className="delay-130">l</span>
                                <span className="delay-140">o</span>
                                <span className="delay-150">s</span>
                                <span className="delay-160">k</span>
                                <span className="delay-170">y</span>
                                <span className="delay-180">2</span>
                                <span className="delay-190">1</span>
                                <span className="delay-200">1</span>
                            </span>
                        </a>
                    </h2>
                    <h2 className="flex justify-center text-center text-2xl mt-5 max-sm:text-2xl">
                        <a
                            href="/pdfs/Samuel_Klosky_Resume.pdf" target="_self"
                            onClick={() => posthog.capture('resume_downloaded')}
                            className="inline-block transition-all duration-300 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring
                                px-6 py-2 border-2 border-hero-muted hover:border-accent
                                hover:scale-105 rounded-sm active:scale-95"
                        >
                            RESUME
                        </a>
                    </h2>
                </div>
                <div className="shift-in absolute bottom-10">
                    <button
                        type="button"
                        className="flex flex-col items-center gap-3 duration-300 hover:underline underline-offset-4 hover:cursor-pointer hover:scale-105 active:scale-95 group rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring"
                        onClick={() => {
                            posthog.capture('scroll_to_projects_clicked');
                            smoothScrollToElement(document.getElementById("ProjectSection"));
                        }}
                        >
                        <span className="text-xl uppercase">See my projects</span>
                        <span className="flex w-6 h-10 rounded-full border-2 border-hero-text group-hover:border-accent justify-center pt-2 transition-colors duration-300">
                            <span className="block w-1 h-2 rounded-full bg-hero-text group-hover:bg-accent animate-bounce transition-colors duration-300" />
                        </span>
                    </button>
                </div>

            </section>
        </>
    );
}