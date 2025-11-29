import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Card, CardContent } from "@/components/ui/card"

export default function Contact() {
  return (
    <section id="contact" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6 perspective">
        <div className="space-y-3">
          <h2 className="text-3xl font-bold tracking-tighter md:text-4xl/tight font-headline" style={{ textShadow: '0 2px 10px hsl(var(--primary) / 0.2)' }}>Connect with the Architects of DeFAI</h2>
          <p className="mx-auto max-w-[600px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Whether you're exploring a strategic partnership, require technical support, or simply wish to engage with our vision for agentic finance, we're here to listen. Your insights are invaluable as we build the future of a self-directed financial world. Reach out and let's shape this new paradigm together.
          </p>
        </div>
        <div className="mx-auto w-full max-w-md space-y-4">
          <Card className="transform-style-3d bg-card/80 backdrop-blur-md border-primary/20 p-6 sm:p-8 shadow-2xl shadow-primary/30 transition-all duration-700 transform hover:shadow-accent/40 hover:scale-105" style={{transform: 'rotateX(-12deg) rotateY(15deg)'}}>
            <CardContent className="p-0">
              <form className="grid gap-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2 text-left">
                    <Label htmlFor="first-name">First name</Label>
                    <Input id="first-name" placeholder="John" className="bg-background/80" />
                  </div>
                  <div className="space-y-2 text-left">
                    <Label htmlFor="last-name">Last name</Label>
                    <Input id="last-name" placeholder="Doe" className="bg-background/80" />
                  </div>
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="john.doe@example.com" className="bg-background/80" />
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Your message..." className="bg-background/80" />
                </div>
                <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 transform hover:scale-110">Send Message</Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  )
}
