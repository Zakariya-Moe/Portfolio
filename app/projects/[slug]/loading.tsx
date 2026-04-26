import { Container } from "@/components/ui/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <div className="pb-32 pt-24">
      <Container>
        <Skeleton className="h-4 w-32" />
        <div className="mt-12 grid gap-12 md:grid-cols-12">
          <div className="space-y-6 md:col-span-8">
            <Skeleton className="h-4 w-64" />
            <Skeleton className="h-20 w-full max-w-2xl" />
            <Skeleton className="h-6 w-full max-w-xl" />
            <Skeleton className="h-6 w-3/4 max-w-lg" />
          </div>
          <div className="md:col-span-4 md:border-l md:border-rule md:pl-8">
            <Skeleton className="h-4 w-24" />
            <div className="mt-4 space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
              <Skeleton className="h-4 w-4/6" />
            </div>
          </div>
        </div>
        <Skeleton className="mt-20 aspect-[16/10] w-full rounded-lg md:aspect-[21/9]" />
      </Container>
    </div>
  );
}
