import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { galleryContent, GalleryItem } from '@/lib/gallery-content';
import Image from 'next/image';

const GalleryCard = ({ item }: { item: GalleryItem }) => {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-transform transform-gpu hover:-translate-y-1 hover:shadow-2xl duration-300 bg-card/80 backdrop-blur-sm">
      {item.type !== 'story' && item.imageUrl && (
        <div className="aspect-w-4 aspect-h-3 overflow-hidden">
          <Image
            src={item.imageUrl}
            alt={item.title}
            width={item.type === 'comic' ? 800 : 600}
            height={item.type === 'comic' ? 600 : 800}
            className="object-cover w-full h-full"
            data-ai-hint={item.imageHint}
          />
        </div>
      )}
      <CardHeader>
        <CardTitle className="font-headline text-xl">{item.title}</CardTitle>
        <CardDescription>A {item.type} woven from a dream.</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <p className="text-muted-foreground italic">"{item.description}"</p>
      </CardContent>
    </Card>
  );
};

export default function GalleryPage() {
  return (
    <div className="container mx-auto px-4 py-12 sm:py-16">
      <div className="text-center mb-12">
        <h1 className="font-headline text-4xl sm:text-5xl font-bold">Dream Gallery</h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          A collection of dreams woven into art and stories. Explore the visions of others.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {galleryContent.map((item) => (
          <GalleryCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}
