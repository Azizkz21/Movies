import Recommended from "./Home/Recommended";
import { useInfiniteMedia } from "../hooks/useInfiniteMedia";

export default function Animation() {
  const { items, loading, error, hasMore, loadMore } = useInfiniteMedia(
    "/discover/movie?with_genres=16&sort_by=popularity.desc",
  );

  return (
    <>
      <Recommended
        title="Animation"
        hasTabs={false}
        more={false}
        dataList={items}
        contentType="movie"
      />
      <div className="container px-4 pb-16 mx-auto my-0">
        {error && <p>{error}</p>}
        {hasMore && (
          <button
            className="px-4 py-2 transition border-2 border-red-600 rounded-xl hover:bg-red-600"
            onClick={loadMore}
            disabled={loading}
          >
            {loading ? "Loading..." : "Load more"}
          </button>
        )}
      </div>
    </>
  );
}
