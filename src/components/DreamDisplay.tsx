import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import Image from 'next/image';

interface DreamDisplayProps {
  story: string | null;
  drawing: string | null;
  comic: string | null;
  loading: 'story' | 'drawing' | 'comic' | null;
}

export default function DreamDisplay({
  story,
  drawing,
  comic,
  loading,
}: DreamDisplayProps) {
  if (!loading && !story && !drawing && !comic) {
    return null;
  }

  const renderContent = () => {
    if (loading === 'story') {
      return (
        <>
          <Skeleton className="h-6 w-1/2 mb-4" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-full mb-2" />
          <Skeleton className="h-4 w-4/5" />
        </>
      );
    }
    if (story) {
      return <p className="text-foreground whitespace-pre-wrap">{story}</p>;
    }

    if (loading === 'drawing' || loading === 'comic') {
      return <Skeleton className="w-full h-96 rounded-lg" />;
    }
    if (drawing) {
      return (
        <Image
          src={drawing}
          alt="AI-generated drawing of the dream"
          width={512}
          height={512}
          className="rounded-lg shadow-lg mx-auto"
        />
      );
    }
    if (comic) {
      return (
        <Image
          src={comic}
          alt="AI-generated comic of the dream"
          width={1024}
          height={512}
          className="rounded-lg shadow-lg mx-auto"
        />
      );
    }
    return null;
  };

  const getTitle = () => {
    if (story || loading === 'story') return 'Your Dream Story';
    if (drawing || loading === 'drawing') return 'Your Dream Drawing';
    if (comic || loading === 'comic') return 'Your Dream Comic';
    return '';
  };

  return (
    <div className="mt-12">
      <Card className="bg-card/80 backdrop-blur-sm shadow-xl">
        <CardHeader>
          <CardTitle className="font-headline text-2xl text-center">{getTitle()}</CardTitle>
        </CardHeader>
        <CardContent>{renderContent()}</CardContent>
      </Card>
    </div>
  );
}
