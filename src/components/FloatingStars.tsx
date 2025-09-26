'use client';

import React, { useState, useEffect } from 'react';
import { Sparkle } from 'lucide-react';
import { cn } from '@/lib/utils';

const Star = ({ style, className }: { style: React.CSSProperties, className?: string }) => {
  return (
    <Sparkle
      className={cn("absolute text-primary/50", className)}
      style={style}
    />
  );
};

export default function FloatingStars() {
  const [stars, setStars] = useState<React.ReactNode[]>([]);

  useEffect(() => {
    const generateStars = () => {
      const newStars = Array.from({ length: 20 }).map((_, i) => {
        const style: React.CSSProperties = {
          left: `${Math.random() * 100}%`,
          top: `${Math.random() * 100}%`,
          animationDuration: `${Math.random() * 10 + 10}s`,
          animationDelay: `${Math.random() * 5}s`,
        };
        const size = Math.random() * 20 + 10;
        return <Star key={i} style={style} className="floating" width={size} height={size} />;
      });
      setStars(newStars);
    };

    generateStars();
  }, []);

  return (
    <div className="fixed top-0 left-0 w-full h-full -z-10 overflow-hidden">
      {stars}
    </div>
  );
}
