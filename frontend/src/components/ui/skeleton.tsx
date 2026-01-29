import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => {
  return (
    <div
      className={`animate-pulse rounded-md bg-gray-200 ${className}`}
    />
  );
};

interface SkeletonCardProps {
  count?: number;
}

export const SkeletonCard: React.FC<SkeletonCardProps> = ({ count = 1 }) => {
  const skeletons = Array.from({ length: count }, (_, i) => (
    <div key={i} className="border-b border-gray-200 px-4 py-5 sm:px-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center">
          <Skeleton className="h-4 w-4 mr-3" />
          <div>
            <Skeleton className="h-4 w-32 mb-2" />
            <Skeleton className="h-3 w-48" />
          </div>
        </div>
        <div className="flex space-x-2">
          <Skeleton className="h-8 w-16" />
          <Skeleton className="h-8 w-16" />
        </div>
      </div>
      <div className="mt-2 flex items-center">
        <Skeleton className="h-3 w-24" />
        <Skeleton className="h-3 w-24 ml-2" />
      </div>
    </div>
  ));

  return <>{skeletons}</>;
};