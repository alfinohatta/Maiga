import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Zap, ShieldCheck, Cpu, Award, Bot } from "lucide-react";

const services = [
  {
    icon: <LineChart className="h-10 w-10 text-accent group-hover:scale-125 transition-transform duration-300" />,
    title: "Predictive On-Chain Signals",
    description: "Gain a critical market edge. Our agents deliver real-time, predictive signals derived from deep analysis of on-chain data, social sentiment, and complex market structures."
  },
  {
    icon: <Bot className="h-10 w-10 text-accent group-hover:scale-125 transition-transform duration-300" />,
    title: "Curated Agent Marketplace",
    description: "Discover, deploy, and manage a diverse collection of specialized AI agents. Choose from institutional-grade strategies built by our experts or the broader Maiga.ai community."
  },
  {
    icon: <Cpu className="h-10 w-10 text-accent group-hover:scale-125 transition-transform duration-300" />,
    title: "Autonomous Strategy Execution",
    description: "Deploy agents that autonomously execute complex DeFi strategies, 24/7. From advanced yield farming to automated derivatives hedging, your strategies operate on autopilot."
  },
];

const coreTech = [
    {
      icon: <ShieldCheck className="h-10 w-10 text-primary group-hover:scale-125 transition-transform duration-300" />,
      title: "Confidential DeFAI with TEEs",
      description: "Our platform leverages Trusted Execution Environments (TEEs) to ensure your proprietary trading strategies remain completely confidential and tamper-proof. True alpha requires true privacy."
    },
    {
      icon: <Award className="h-10 w-10 text-primary group-hover:scale-125 transition-transform duration-300" />,
      title: "Proof of Trading (PoT) Rewards",
      description: "We've pioneered a fair and transparent reward system. The more alpha your agents generate for the ecosystem, the more $MAIGA tokens you earn. Your contribution directly translates to your reward."
    },
]

export default function Services() {
  return (
    <section id="services" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium shadow-md">
            Platform Capabilities
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline" style={{ textShadow: '0 3px 12px hsl(var(--primary) / 0.2)' }}>The Command Center for Agentic Finance</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Maiga.ai provides more than just tools; it's a comprehensive, institutional-grade platform for composing, deploying, and managing your own decentralized AI workforce to conquer financial markets.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:grid-cols-3 md:gap-12 lg:max-w-none mt-12 perspective">
          {services.map((service, i) => (
            <Card key={service.title} className="transform-style-3d group text-center flex flex-col bg-card/80 backdrop-blur-md border-primary/20 shadow-lg hover:shadow-accent/50 transition-all duration-500 ease-in-out transform hover:-translate-y-6 hover:border-accent/80 hover:scale-110" style={{transform: `rotateY(${(i * 15) - 15}deg) rotateX(8deg)`}}>
              <CardHeader className="items-center">
                {service.icon}
                <CardTitle className="text-2xl font-bold">{service.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{service.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
         <div className="mx-auto grid max-w-5xl items-stretch gap-8 sm:grid-cols-1 md:grid-cols-2 lg:max-w-none mt-16 perspective">
          {coreTech.map((tech, i) => (
            <Card key={tech.title} className="transform-style-3d group text-left flex flex-col bg-card/80 backdrop-blur-md border-primary/20 shadow-xl hover:shadow-primary/50 transition-all duration-500 ease-in-out transform hover:-translate-y-6 hover:border-primary/80 hover:scale-110" style={{transform: `rotateY(${(i % 2) * 25 - 12.5}deg) rotateX(3deg)`}}>
              <CardHeader className="flex flex-row items-center gap-4">
                {tech.icon}
                <CardTitle className="mt-0 text-2xl font-bold">{tech.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-1">
                <CardDescription>{tech.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
