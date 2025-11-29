import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const tiers = [
  {
    name: "Pathfinder",
    price: "Free",
    description: "For individuals ready to explore the power of agentic finance.",
    features: ["Access to all community-built agents", "Deploy up to 2 active agents simultaneously", "Basic performance and risk analytics", "Community Discord support"],
    cta: "Start Your Journey"
  },
  {
    name: "Architect",
    price: "$99",
    priceSuffix: "/ month",
    description: "For serious traders and investors who demand a performance edge.",
    features: ["Access to premium, high-alpha Maiga.ai agents", "Deploy up to 10 active agents", "Advanced alpha & on-chain insights dashboard", "Real-time strategy monitoring and alerts", "Priority email & private Discord channel support"],
    cta: "Become an Architect",
    popular: true
  },
  {
    name: "Titan",
    price: "Custom",
    description: "For quant funds, DAOs, and institutional-grade players.",
    features: ["Unlimited agent deployment and backtesting", "Custom agent development & strategy integration (SDK)", "Dedicated, private infrastructure & support SLAs", "Direct access to our core research and engineering teams", "Co-marketing and ecosystem partnership opportunities"],
    cta: "Contact Enterprise Sales"
  }
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium shadow-md">
            Pricing Plans
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline" style={{ textShadow: '0 3px 12px hsl(var(--primary) / 0.2)' }}>Unlock Your True Trading Potential</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our tiered plans are designed to scale with your ambition and sophistication. Whether you're just starting your DeFAI journey or managing a large fund, there's a Maiga.ai plan built for you.
          </p>
        </div>
        <div className="mx-auto grid max-w-sm items-start gap-8 sm:max-w-4xl sm:grid-cols-2 md:gap-12 lg:max-w-5xl lg:grid-cols-3 mt-12 perspective">
          {tiers.map((tier) => (
            <Card key={tier.name} className={`transform-style-3d flex flex-col bg-card/80 backdrop-blur-md border-primary/20 transition-all duration-500 ease-in-out hover:border-primary/60
              ${tier.popular ? 'border-primary ring-2 ring-primary shadow-2xl shadow-primary/50 transform scale-105 hover:scale-110 -rotate-3' : 'shadow-lg hover:shadow-primary/40 transform hover:-translate-y-4 hover:rotate-y-12'}`} style={{transformStyle: 'preserve-3d'}}>
              <CardHeader>
                <CardTitle className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent" style={{ textShadow: '0 1px 5px hsl(var(--accent)/0.4)' }}>{tier.name}</CardTitle>
                <div className="flex items-baseline">
                  <span className="text-4xl font-extrabold">{tier.price}</span>
                  {tier.priceSuffix && <span className="ml-1 text-muted-foreground">{tier.priceSuffix}</span>}
                </div>
                <CardDescription>{tier.description}</CardDescription>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-4">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-accent mt-1 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full" variant={tier.popular ? "default" : "outline"}>{tier.cta}</Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
