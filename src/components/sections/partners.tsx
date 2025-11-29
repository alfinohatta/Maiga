import { Cpu, Combine, Waves, Layers, Shield, Atom } from "lucide-react";

const partners = [
  { name: "Quantum Ledger", icon: <Cpu className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" /> },
  { name: "Nexus Protocol", icon: <Combine className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" /> },
  { name: "AetherNet", icon: <Waves className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" /> },
  { name: "ChainLayer", icon: <Layers className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" /> },
  { name: "Aegis Security", icon: <Shield className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" /> },
  { name: "DeFi Core", icon: <Atom className="h-10 w-10 text-muted-foreground group-hover:text-primary transition-colors duration-300" /> },
];

export default function Partners() {
  return (
    <section id="partners" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline" style={{ textShadow: '0 2px 10px hsl(var(--primary) / 0.2)' }}>Our Partners & Integrations</h2>
            <p className="max-w-[600px] text-muted-foreground md:text-xl/relaxed">
              We collaborate with leading projects and protocols to build a stronger DeFAI ecosystem.
            </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center justify-items-center perspective">
            {partners.map((partner) => (
              <div key={partner.name} className="transform-style-3d flex group flex-col items-center gap-4 text-center p-4 rounded-lg transition-all duration-500 transform hover:-translate-y-4 hover:bg-secondary/60 hover:shadow-2xl hover:shadow-primary/30 hover:scale-110" style={{transform: 'rotateX(15deg) rotateY(5deg)'}}>
                {partner.icon}
                <span className="font-semibold text-muted-foreground group-hover:text-foreground transition-colors duration-300">{partner.name}</span>
              </div>
            ))}
        </div>
      </div>
    </section>
  )
}
