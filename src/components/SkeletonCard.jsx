export default function SkeletonCard() {
  return (
    <div className="bg-white dark:bg-gray-800 shadow-md rounded-xl overflow-hidden animate-pulse">
      {/* Image Skeleton */}
      <div className="w-full aspect-[2/3] bg-gray-300 dark:bg-gray-700"></div>
      
      {/* Content Skeleton */}
      <div className="p-3 space-y-3">
        {/* Title skeleton */}
        <div className="space-y-2">
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-full"></div>
          <div className="h-4 bg-gray-300 dark:bg-gray-700 rounded w-3/4"></div>
        </div>
        
        {/* Author skeleton */}
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-2/3"></div>
        
        {/* Year skeleton */}
        <div className="h-3 bg-gray-300 dark:bg-gray-700 rounded w-1/3"></div>
        
        {/* Tags skeleton */}
        <div className="flex gap-2 pt-2">
          <div className="h-6 w-12 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
          <div className="h-6 w-16 bg-gray-300 dark:bg-gray-700 rounded-full"></div>
        </div>
      </div>
    </div>
  );
}
