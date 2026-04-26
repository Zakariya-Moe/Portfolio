import { cn } from "@/lib/utils";

type SkeletonProps = {
  className?: string;
};

export function Skeleton({ className }: SkeletonProps) {
  return (
    <div
      aria-hidden
      className={cn(
        "relative overflow-hidden rounded bg-paper-sunk",
        "before:absolute before:inset-0 before:-translate-x-full",
        "before:animate-[shimmer_1.8s_ease-in-out_infinite]",
        "before:bg-gradient-to-r before:from-transparent before:via-ink/5 before:to-transparent",
        className,
      )}
      style={{
        // Inline keyframes supplement for the shimmer — Tailwind handles the rest
      }}
    />
  );
}
