import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin } from "lucide-react";

const events = [
  {
    title: "Keynote: The Rise of Agentic AI in DeFI",
    conference: "AI in DeFi Global Summit",
    date: "October 28, 2024",
    location: "Dubai, UAE",
    description: "Our CEO, Alex Mercer, will deliver a keynote on the paradigm shift from passive DeFi to active, agentic finance. He'll unveil the core architecture of Maiga.ai and share our vision for a self-sovereign financial future.",
    link: "#",
  },
  {
    title: "Workshop: Building Your First AI Trading Agent",
    conference: "DevConnect Amsterdam",
    date: "November 14, 2024",
    location: "Amsterdam, Netherlands",
    description: "A hands-on workshop for developers. Learn how to use the Maiga.ai SDK to build, backtest, and deploy your first AI trading agent on the Solana devnet. Limited spots available, so register your interest early!",
    link: "#",
  },
  {
    title: "Deep Dive: $MAIGA Tokenomics & Proof-of-Trading",
    conference: "Community Call",
    date: "December 1, 2024",
    location: "Virtual / Discord",
    description: "Join our core research team for an in-depth community call. We'll break down the $MAIGA token utility, the mechanics of our Proof of Trading (PoT) reward system, and answer your toughest questions.",
    link: "#",
  }
];

export default function Events() {
  return (
    <section id="events" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium shadow-md">
            Events & Community
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline" style={{ textShadow: '0 3px 12px hsl(var(--primary) / 0.2)' }}>Connect With the MaigaVerse</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are deeply committed to building in the open and fostering a strong community. Find us at these upcoming events to learn more, ask questions, and meet the team building the future of agentic finance.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:max-w-none mt-12 perspective">
          {events.map((event, i) => (
            <Card key={event.title} className="transform-style-3d flex flex-col bg-card/80 backdrop-blur-md border-primary/20 shadow-xl hover:shadow-primary/50 transition-all duration-500 ease-in-out transform hover:-translate-y-6 hover:border-primary/70 hover:shadow-2xl hover:scale-105" style={{transform: `rotateY(${(i % 2) * 20 - 10}deg) rotateX(7deg)`}}>
              <CardHeader>
                <CardTitle>{event.title}</CardTitle>
                 <p className="font-semibold text-primary">{event.conference}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4" />
                        <span>{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        <span>{event.location}</span>
                    </div>
                </div>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{event.description}</CardDescription>
              </CardContent>
              <CardFooter>
                <Button asChild variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors duration-300">
                  <a href={event.link} target="_blank" rel="noopener noreferrer">Learn More & Register</a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
