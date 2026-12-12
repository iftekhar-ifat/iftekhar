import MaxWidthWrapper from "@/components/max-width-wrapper";
import LoadingIndicator from "@/components/loading-indicator";

export default function Loading() {
  return (
    <MaxWidthWrapper className="my-4">
      <LoadingIndicator />
    </MaxWidthWrapper>
  );
}
