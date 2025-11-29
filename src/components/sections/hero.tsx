import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Hero() {
  return (
    <section id="home" className="container flex flex-col items-center justify-center gap-8 py-24 text-center md:py-40 perspective">
        <h1 className="font-headline text-5xl md:text-8xl font-extrabold tracking-tighter leading-tight text-transparent bg-clip-text bg-gradient-to-br from-primary via-accent to-purple-400 transform transition-transform duration-500 hover:scale-110 hover:rotate-x-12"
            style={{ textShadow: '0 8px 30px hsl(var(--primary) / 0.4), 0 2px 10px hsl(var(--accent) / 0.3)', transformStyle: 'preserve-3d' }}>
          Deploy Autonomous AI Agents <br/> for <span className="text-primary">Programmable Finance</span>
        </h1>
        <p className="mt-4 max-w-3xl text-lg text-muted-foreground md:text-xl transform transition-transform duration-500 hover:scale-105" style={{ transformStyle: 'preserve-3d', textShadow: '0 1px 4px black' }}>
          Welcome to MaigaVerse, where agentic AI and Web3 converge. Deploy self-sovereign agents that execute sophisticated trading strategies, optimize yield, and discover alpha across the decentralized financial frontier. This is the dawn of a new paradigm: finance that is intelligent, autonomous, and truly programmable.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4 transform-style-3d">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 animate-pulse-glow text-lg font-bold shadow-2xl shadow-accent/40 transition-transform hover:scale-110 hover:-translate-y-2 transform" >
            <Link href="#collections">Deploy an Agent Now</Link>
          </Button>
          <Button asChild variant="outline" size="lg" className="text-lg font-bold border-2 border-primary/50 hover:bg-primary/10 hover:text-primary transition-all duration-300 transform hover:scale-110 hover:-translate-y-2 shadow-lg hover:shadow-primary/20">
            <Link href="#about">Read the Litepaper</Link>
          </Button>
        </div>
    </section>
  );
}
