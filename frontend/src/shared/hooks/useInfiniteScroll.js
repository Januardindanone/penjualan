import { useEffect } from "preact/hooks";

export default function useInfiniteScroll({
  targetRef,
  enabled = true,
  hasMore,
  loading,
  onLoadMore,
}) {
  useEffect(() => {
    if (!enabled || !targetRef.current) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && hasMore && !loading) {
        onLoadMore();
      }
    });

    observer.observe(targetRef.current);

    return () => observer.disconnect();
  }, [enabled, targetRef, hasMore, loading, onLoadMore]);
}
