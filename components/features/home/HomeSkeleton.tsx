import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface HomeSkeletonProps {
  variant: 'hero' | 'marquee' | 'projects' | 'experience' | 'blog' | 'cta';
  className?: string;
}

export function HomeSkeleton({ variant, className }: HomeSkeletonProps) {
  if (variant === 'marquee') {
    return (
      <div className={cn('py-12 border-y border-white/5', className)}>
        <div className="container mx-auto px-4 md:px-8 xl:px-4 mb-6">
          <Skeleton className="h-3 w-32" />
        </div>
        <div className="flex gap-3 px-4 overflow-hidden">
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-9 w-32 rounded-full shrink-0" />
          ))}
        </div>
      </div>
    );
  }

  if (variant === 'projects') {
    return (
      <div className={cn('py-24 container mx-auto px-4 md:px-8 xl:px-4', className)}>
        <div className="mb-16">
          <Skeleton className="h-3 w-28 mb-3" />
          <Skeleton className="h-8 w-64" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="aspect-[4/3] rounded-2xl" />
          <Skeleton className="aspect-video rounded-2xl" />
          <Skeleton className="aspect-video rounded-2xl" />
        </div>
      </div>
    );
  }

  if (variant === 'experience') {
    return (
      <div className={cn('py-24 container mx-auto px-4 md:px-8 xl:px-4', className)}>
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-3">
            <Skeleton className="h-3 w-24 mb-3" />
            <Skeleton className="h-8 w-56 mb-12" />
            <div className="space-y-8">
              {Array.from({ length: 3 }).map((_, i) => (
                <div key={i} className="pl-8 border-l border-white/10 space-y-2">
                  <Skeleton className="h-4 w-40" />
                  <Skeleton className="h-3 w-28" />
                  <Skeleton className="h-3 w-24" />
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <Skeleton className="h-3 w-24 mb-3" />
            <Skeleton className="h-8 w-32 mb-12" />
            <div className="rounded-2xl border border-white/10 p-6 space-y-4">
              <div className="grid grid-cols-3 gap-4">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div key={i} className="text-center space-y-1">
                    <Skeleton className="h-8 w-12 mx-auto" />
                    <Skeleton className="h-3 w-12 mx-auto" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'blog') {
    return (
      <div className={cn('py-24 container mx-auto px-4 md:px-8 xl:px-4', className)}>
        <div className="mb-12">
          <Skeleton className="h-3 w-20 mb-3" />
          <Skeleton className="h-8 w-40" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="rounded-2xl border border-white/10 p-6 space-y-3">
              <Skeleton className="h-3 w-20" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-3 w-3/4" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return null;
}
