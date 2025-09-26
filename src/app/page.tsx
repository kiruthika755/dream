import DreamForm from '@/components/DreamForm';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export default function Home() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16 lg:py-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-headline text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
          Weave Your Dreams into Reality
        </h1>
        <p className="mt-6 text-lg leading-8 text-muted-foreground">
          Just woke up? Capture the fleeting fragments of your dream below. Our
          AI will transform your words into a unique story, drawing, or comic
          strip.
        </p>
      </div>

      <Card className="mx-auto mt-12 max-w-4xl shadow-2xl backdrop-blur-sm bg-card/80">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">
            Tell Us Your Dream
          </CardTitle>
        </CardHeader>
        <CardContent>
          <DreamForm />
        </CardContent>
      </Card>
    </div>
  );
}
