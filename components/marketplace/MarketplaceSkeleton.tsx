import { Skeleton } from "@/components/shared/Skeleton";
import { NFTCardSkeleton } from "./NFTCardSkeleton";

export const MarketplaceSkeleton = () => {
  return (
    <section
      role="status"
      aria-busy="true"
      aria-label="Loading marketplace"
      className="flex w-full flex-col gap-5"
    >
      <div className="grid grid-cols-1 gap-3 md:grid-cols-[7fr_3fr]">
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>

      <div
        className="
          grid grid-cols-1 gap-6
          sm:grid-cols-2
          lg:grid-cols-3
          xl:grid-cols-4
        "
      >
        {Array.from({ length: 4 }, (_, index) => (
          <NFTCardSkeleton key={index} />
        ))}
      </div>

      <div className="mt-6 flex justify-center gap-2">
        <Skeleton className="h-14 w-12" />
        <Skeleton className="h-14 w-12" />
        <Skeleton className="h-14 w-12" />
      </div>

      <span className="sr-only">
        Loading NFT listings...
      </span>
    </section>
  );
};