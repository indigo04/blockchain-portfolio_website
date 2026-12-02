import { Skeleton } from "@/components/shared/Skeleton";

export const NFTCardSkeleton = () => {
  return (
    <div
      aria-hidden="true"
      className="
        flex flex-col overflow-hidden
        rounded-xl border border-white/10
        bg-black/20
      "
    >
      <Skeleton className="aspect-square w-full" />

      <div className="flex flex-col gap-2 p-3">
        <Skeleton className="h-6 w-3/4" />

        <Skeleton className="h-5 w-1/4" />

        <div className="flex items-center gap-2">
          <Skeleton className="h-4 w-28" />
          <Skeleton className="size-5" />
        </div>

        <Skeleton className="h-6 w-28" />
      </div>

      <Skeleton className="mt-auto h-14 w-full" />
    </div>
  );
};
