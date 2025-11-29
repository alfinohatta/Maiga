'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface CharacterCardProps {
  name: string;
  description: string;
  alphaInsights: string;
}

export default function CharacterCard({ name, description, alphaInsights }: CharacterCardProps) {
  return (
    <Card className="flex flex-col h-full bg-card/80 backdrop-blur-sm border-primary/20 shadow-lg hover:shadow-primary/50 transition-all duration-500 ease-in-out transform hover:-translate-y-4 hover:border-primary/70 hover:shadow-2xl">
      <CardHeader>
        <CardTitle className="pt-4 text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent" style={{ textShadow: '0 2px 6px hsl(var(--primary) / 0.3)' }}>{name}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-sm text-muted-foreground">{alphaInsights}</p>
      </CardContent>
    </Card>
  );
}
