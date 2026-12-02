import { MarketplaceHeader } from "@/components/marketplace/MarketplaceHeader";
import { MarketplaceSkeleton } from "@/components/marketplace/MarketplaceSkeleton";
import { MarketplaceWrapper } from "@/components/marketplace/MarketplaceWrapper";
import { Suspense } from "react";

type PageProps = {
  searchParams: Promise<{ query?: string }>;
};

export default function Home({ searchParams }: PageProps) {
  return (
    <>
      <MarketplaceHeader />
      <Suspense fallback={<MarketplaceSkeleton />}>
        <MarketplaceWrapper searchParams={searchParams} />
      </Suspense>
    </>
  );
}
