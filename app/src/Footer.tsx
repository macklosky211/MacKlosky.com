"use client";
import posthog from "posthog-js";

export default function Footer() {
    return (
        <>
            <section className="h-auto py-10 bg-linear-to-t from-transparent from-5% to-surface-section text-hero-text">
                <div className="flex flex-row items-center w-full h-full text-center text-3xl max-sm:flex-col max-sm:space-y-5">
                    {/* Left Third - Email */}
                    <p className="flex-1 underline hover:text-accent duration-300 hover:scale-105 active:scale-95">
                        <a target="_blank" rel="noopener noreferrer" href="mailto:macklosky21@gmail.com"
                            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring"
                            onClick={() => posthog.capture('social_link_clicked', { platform: 'email', url: 'mailto:macklosky21@gmail.com' })
                            }>
                            MacKlosky21@gmail.com
                        </a>
                    </p>

                    {/* Center Section - Name */}
                    <h1 className="flex-2 text-6xl max-sm:text-4xl text-hero-text -rotate-z-1 font-bold hover:rotate-z-0 hover:scale-105 active:scale-105 duration-300 hover:cursor-pointer active:rotate-x-360 hover:text-accent">
                        Samuel Mac Klosky
                    </h1>

                    {/* Right Third - Back to top button */}
                    <p className="underline flex-1 cursor-pointer hover:text-accent duration-300 hover:scale-105 active:scale-95">
                        <button type="button" className="underline cursor-pointer rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-ring" onClick={() => {
                            posthog.capture('scroll_to_top_clicked');
                            document.getElementById("TitleCard")?.scrollIntoView({ behavior: "smooth" });
                        }}>
                            Back to Top
                        </button>
                    </p>
                </div>

            </section>
        </>
    );
}
