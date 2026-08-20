import { Skeleton } from '@/components/ui/skeleton';
import { cn } from '@/lib/utils';

interface BentoGridSkeletonProps {
  className?: string;
}

export function BentoGridSkeleton({ className }: BentoGridSkeletonProps) {
  return (
    <div className={cn("rounded-2xl border border-white/10 bg-white/[0.04] p-6", className)}>
      <div className="flex items-center gap-2.5 mb-5">
        <Skeleton className="h-8 w-8 rounded-lg" />
        <Skeleton className="h-4 w-32" />
      </div>
      <Skeleton className="h-4 w-full mb-2" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-4 w-1/2" />
    </div>
  );
}