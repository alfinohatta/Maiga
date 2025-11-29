import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";

const features = [
  "Proprietary AI for Predictive Analytics",
  "Seamless Integration with On-Chain Data",
  "Decentralized 'DeFAI' Token Economy",
  "Confidential Computing via TEEs",
  "Equitable Proof-of-Trading Rewards",
  "Agentic & Autonomous Ecosystem"
];

export default function About() {
  return (
    <section id="about" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
        <div className="space-y-6">
          <div className="inline-block rounded-lg bg-primary/10 px-4 py-2 text-sm text-primary font-semibold tracking-wider shadow-lg">
            About Maiga.ai
          </div>
          <h2 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl font-headline text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-primary" style={{ textShadow: '0 4px 15px hsl(var(--primary) / 0.2)' }}>Engineering the Future of Autonomous Finance</h2>
          <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Maiga.ai is the nexus of artificial intelligence and decentralized finance, a Web3-native ecosystem where powerful, autonomous AI agents are accessible to traders, creators, and developers. Our mission is to democratize access to institutional-grade financial tools, unlocking unprecedented alpha in the DeFAI landscape. We envision a future where finance is not just open and transparent, but also intelligent and self-directed.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((feature) => (
              <div key={feature} className="flex items-center gap-3 transform transition-transform hover:scale-110 duration-300 p-2 rounded-lg hover:bg-primary/10">
                <CheckCircle className="h-6 w-6 text-accent" />
                <span className="font-semibold text-lg">{feature}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-center perspective">
            <div className="transform-style-3d w-full max-w-md space-y-6 rounded-2xl border border-primary/30 bg-card/60 backdrop-blur-md p-8 shadow-2xl shadow-primary/30 transform transition-transform duration-700 hover:rotate-y-[-20deg] hover:rotate-x-[15deg] hover:shadow-accent/40 hover:scale-105" style={{ transform: 'rotateY(-15deg) rotateX(10deg)' }}>
                <h3 className="text-3xl font-bold text-center font-headline" style={{ textShadow: '0 2px 8px hsl(var(--accent) / 0.5)' }}>Our Core Philosophy</h3>
                <p className="text-center text-muted-foreground text-lg">
                    We are architects of a fully autonomous, decentralized financial ecosystem. Here, AI agents, governed by immutable smart contracts, execute sophisticated strategies with unparalleled efficiency and ironclad security. We see a future beyond simple automation; we are building for intelligent, agentic systems that can reason, adapt, and act independently to navigate the complexities of modern markets.
                </p>
            </div>
        </div>
      </div>
    </section>
  )
}
