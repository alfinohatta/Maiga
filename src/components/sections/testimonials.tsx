import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "0xAlphaSeeker",
    handle: "@AlphaSeeker",
    avatar: "AS",
    text: "I've been full-time in DeFi since 2020, and Maiga.ai is the first platform that feels like a genuine 10x leap. The quality of alpha from their premium agents is consistently outperforming my own manual strategies. It's an indispensable part of my toolkit now.",
    rating: 5,
  },
  {
    name: "DeFi Dad",
    handle: "@DeFi_Dad",
    avatar: "DD",
    text: "As someone who values time, the Yield Harvester agent is a game-changer. It's autonomously compounding my stablecoin yield across three different chains. I set it up in minutes, and now I just watch the returns grow. It's saved me countless hours and gas fees.",
    rating: 5,
  },
  {
    name: "Giga Chad",
    handle: "@GigaChadDev",
    avatar: "GC",
    text: "The tech is legit. Their use of TEEs for confidential computing isn't just marketing fluff—it's a fundamental requirement for secure and truly decentralized AI that can handle private data. The developer SDK is also well-documented and thoughtfully designed. Highly impressive.",
    rating: 5,
  },
  {
    name: "DAO Treasury Manager",
    handle: "@StableDAO",
    avatar: "SD",
    text: "Managing a DAO treasury is a 24/7 job. Maiga.ai's agents have allowed us to automate our treasury management strategies, from earning yield on stablecoins to executing token buybacks. It's increased our efficiency and transparency immensely.",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-primary/10 px-3 py-1 text-sm text-primary font-medium shadow-md">
            Testimonials
          </div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline" style={{ textShadow: '0 3px 12px hsl(var(--primary) / 0.2)' }}>Straight from the Vanguard of DeFAI</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Our earliest users are seasoned traders, developers, and DeFi natives who demand performance and security. Here's what they have to say about their experience with Maiga.ai.
          </p>
        </div>
        <div className="mx-auto grid max-w-5xl items-start gap-8 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2 lg:max-w-4xl mt-12 perspective">
          {testimonials.map((testimonial, i) => (
            <Card key={testimonial.name} className="transform-style-3d bg-card/80 backdrop-blur-md border-primary/20 shadow-xl hover:shadow-primary/50 transition-all duration-500 ease-in-out transform hover:-translate-y-6 hover:border-primary/70 hover:shadow-2xl hover:scale-105" style={{transform: `rotateY(${(i % 2) * 28 - 14}deg) rotateX(6deg)`}}>
              <CardContent className="p-6">
                <div className="flex items-center gap-4 mb-4">
                  <Avatar className="h-12 w-12 border-2 border-accent shadow-lg">
                    <AvatarFallback className="bg-primary/20 font-bold text-lg">{testimonial.avatar}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-sm text-primary">{testimonial.handle}</p>
                  </div>
                </div>
                <p className="text-muted-foreground mb-4 text-lg italic">"{testimonial.text}"</p>
                <div className="flex items-center gap-0.5">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
