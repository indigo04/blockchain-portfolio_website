import type { ComponentProps } from "react";

type SkeletonProps = ComponentProps<"div">;

export const Skeleton = ({
  className = "",
  ...props
}: SkeletonProps) => {
  return (
    <div
      aria-hidden="true"
      className={`skeleton ${className}`}
      {...props}
    />
  );
};