import { useEffect } from "react";
import { Background } from "@/components/portfolio/Background";
import { Navbar } from "@/components/portfolio/Navbar";
import { SolutionSlideshow } from "@/components/portfolio/SolutionSlideshow";
import { Contact } from "@/components/portfolio/Contact";
import { Footer } from "@/components/portfolio/Footer";
import { portfolio } from "@/lib/portfolio";

export default function Solutions() {
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, []);

  return (
    <div className="relative min-h-screen overflow-x-clip text-foreground bg-background">
      <Background />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 sm:py-8 lg:py-12 flex flex-col lg:flex-row lg:gap-12 lg:items-start">
        <Navbar />
        <main className="relative z-10 flex-1 w-full mt-24 lg:mt-0 flex flex-col items-center">
          <div className="w-full max-w-4xl pt-12 pb-8 text-center">
            <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
              Digital Solutions
            </h1>
            <p className="mt-4 text-base text-muted-foreground sm:text-lg">
              Real-world web platforms and tools built to help teams and customers move faster.
            </p>
          </div>

          <div className="w-full py-6">
            <SolutionSlideshow items={portfolio.solutions} />
          </div>

          <p className="mt-8 max-w-2xl text-center text-base font-medium text-muted-foreground sm:text-lg">
            Want to be the next to fill it up with a digital solution that works for you? Contact me!
          </p>

          <div className="w-full">
            <Contact />
          </div>
          <div className="w-full">
            <Footer />
          </div>
        </main>
      </div>
    </div>
  );
}
