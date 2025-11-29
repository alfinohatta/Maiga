import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const positions = [
  {
    title: "AI/ML Quantitative Analyst",
    location: "Global Remote",
    description: "Design, implement, and rigorously backtest high-frequency trading models. A deep understanding of statistical arbitrage, time-series analysis, and machine learning is crucial. You'll be working at the cutting edge of predictive modeling.",
  },
  {
    title: "Lead Protocol Engineer (Rust/Solana)",
    location: "Global Remote",
    description: "Architect and build the next generation of our core DeFAI protocol. You will focus on achieving massive scalability and capital efficiency on high-throughput blockchains like Solana. Expertise in systems-level programming and smart contracts is required.",
  },
  {
    title: "Senior Product Designer (UX/UI)",
    location: "Global Remote",
    description: "Craft beautiful, intuitive, and data-rich user experiences for our agent marketplace, strategy builder, and governance dashboard. A strong passion for data visualization and a deep understanding of user-centric design in complex domains is a must.",
  },
    {
    title: "Community & Ecosystem Manager",
    location: "Global Remote",
    description: "Lead the growth and engagement of the MaigaVerse community. You will be responsible for managing social channels, organizing events, and fostering a vibrant ecosystem of developers, traders, and partners around our platform.",
  }
];

export default function Careers() {
  return (
    <section id="careers" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium shadow-md">
            Join Our Mission
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline" style={{ textShadow: '0 3px 12px hsl(var(--primary) / 0.2)' }}>Build the Future of Agentic Finance</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            We are a distributed team of pioneers, quants, engineers, and dreamers. If you are driven by solving incredibly complex challenges and want to make a lasting impact at the intersection of AI and Web3, we want to hear from you. Help us build the new financial paradigm.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:max-w-4xl mt-12 perspective">
          {positions.map((position, i) => (
            <Card key={position.title} className="transform-style-3d flex flex-col bg-card/80 backdrop-blur-md border-primary/20 shadow-xl hover:shadow-primary/50 transition-all duration-500 ease-in-out transform hover:-translate-y-6 hover:border-primary/70 hover:shadow-2xl hover:scale-105" style={{transform: `rotateY(${(i % 2) * 24 - 12}deg) rotateX(8deg)`}}>
              <CardHeader>
                <CardTitle>{position.title}</CardTitle>
                <CardDescription>{position.location}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <p className="text-muted-foreground">{position.description}</p>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground transition-colors duration-300">View Opening & Apply</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
