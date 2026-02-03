import { icons } from "../../components/icons";
import { formatRuntime } from "../../Function/formatRuntime";
import { Link } from "react-router-dom";
import type { Category, ContentCard, MediaType } from "../../types/media";

type Props = {
  setCategory?: (category: Category) => void;
  category?: Category;
  dataList?: ContentCard[];
  title: string;
  hasTabs: boolean;
  more: boolean;
  contentType?: MediaType;
  resolveContentType?: (item: ContentCard) => MediaType;
};

export default function Recommended({
  setCategory,
  category,
  dataList = [],
  title,
  hasTabs,
  more,
  contentType,
  resolveContentType,
}: Props) {
  const categoryMap: Record<Category, MediaType> = {
    movies: "movie",
    series: "tv",
    animation: "movie",
  };
  const finalType = category ? categoryMap[category] : contentType;

  return (
    <section className="pb-16">
      <div className="container flex flex-col gap-6 px-4 mx-auto my-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-col items-start gap-2 md:gap-6 sm:flex-row">
            <h2 className="font-sans text-2xl font-bold">{title}</h2>
            {hasTabs && (
              <div className="flex items-center gap-2 md:gap-6">
                <button
                  onClick={() => setCategory?.("movies")}
                  className={`p-1 transition  border-2  rounded-xl ${category === "movies" ? "bg-red-500 border-transparent hover:border-white hover:bg-transparent" : "bg-transparent border-red-600 hover:border-transparent hover:bg-red-600"}`}
                >
                  Movies
                </button>
                <button
                  onClick={() => setCategory?.("series")}
                  className={`p-1 transition  border-2  rounded-xl  ${category === "series" ? "bg-red-500 border-transparent hover:border-white hover:bg-transparent" : "bg-transparent border-red-600 hover:border-transparent hover:bg-red-600"}`}
                >
                  Series
                </button>
                <button
                  onClick={() => setCategory?.("animation")}
                  className={`p-1 transition  border-2  rounded-xl  ${category === "animation" ? "bg-red-500 border-transparent hover:border-white hover:bg-transparent" : "bg-transparent border-red-600 hover:border-transparent hover:bg-red-600"}`}
                >
                  Animation
                </button>
              </div>
            )}
          </div>
          {more && (
            <Link
              className="flex items-center gap-2 text-2xl font-semibold text-gray-500 transition hover:text-red-500"
              to={"recentlySeries"}
            >
              View all
              <img
                src={icons.trendingArrow}
                width={22}
                height={20}
                loading="lazy"
                alt="arrow"
              />
            </Link>
          )}
        </div>
        <ul className="grid grid-cols-1 gap-8 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2">
          {dataList.length > 0 &&
            dataList.map((item) => (
              <li key={item.id}>
                <Link
                  to={`/detailsPage/${resolveContentType?.(item) ?? finalType ?? "movie"}/${item.id}`}
                  className="flex flex-col gap-4 transition group"
                >
                  <div className="relative overflow-hidden transition rounded-xl after:absolute after:inset-0 after:bg-black/30 after:z-10">
                    <img
                      className="object-cover w-full transition rounded-xl h-344h group-hover:scale-110"
                      src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
                      width={256}
                      height={344}
                      loading="lazy"
                      alt={`${item.name || item.title}`}
                    />
                    {item.seasons &&
                      item.seasons?.slice(-1).map((item) => (
                        <span
                          className="absolute z-20 flex items-center gap-3 p-1 bg-red-500 rounded-md left-4 top-2"
                          key={item.id}
                        >
                          EP {item.episode_count}
                        </span>
                      ))}
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex-shrink-0 font-sans text-base font-medium">
                      {item.title && item.title?.slice(0, 10)}
                      {item.name && item.name?.slice(0, 10)}
                    </p>
                    <ul className="flex items-center gap-1">
                      <li className="p-1 bg-red-600 rounded-md">HD</li>
                      {item.seasons &&
                        item.seasons?.slice(-1).map((item) => (
                          <li
                            className="flex items-center gap-1 p-1 border-2 border-red-600 rounded-md"
                            key={item.id}
                          >
                            Season {item.season_number}
                          </li>
                        ))}
                      {typeof item.runtime === "number" && (
                        <li className="flex items-center gap-1 p-1 border-2 border-red-600 rounded-md">
                          <img
                            src={icons.time}
                            width={13}
                            height={13}
                            loading="lazy"
                            alt="time"
                          />
                          {formatRuntime(item.runtime)}
                        </li>
                      )}
                    </ul>
                  </div>
                </Link>
              </li>
            ))}
        </ul>
      </div>
    </section>
  );
}
