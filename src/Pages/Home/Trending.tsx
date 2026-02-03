import { formatRuntime } from "../../Function/formatRuntime";
import { Link } from "react-router-dom";
import { icons } from "../../components/icons";
import type { ContentCard } from "../../types/media";

interface Props {
  trending: ContentCard[];
}

export default function Trending({ trending }: Props) {
  return (
    <section className="pb-16">
      <div className="container flex flex-col gap-6 px-4 mx-auto my-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-sans text-2xl font-bold">Trending</h2>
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
        </div>
        <ul className="grid grid-cols-1 gap-8 xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2">
          {trending.length > 0 &&
            trending.map((item) => (
              <li  key={item.id}>
                <Link className="flex flex-col gap-4 transition group" to={`detailsPage/movie/${item.id}`}>
                  <div className="relative overflow-hidden rounded-xl after:absolute after:inset-0 after:bg-black/30 after:z-10">
                    <img
                      className="object-cover w-full transition rounded-xl h-283h group-hover:scale-110"
                      src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
                      width={352}
                      height={293}
                      loading="lazy"
                      alt={`${item.title}`}
                    />
                    <span className="absolute z-20 flex items-center gap-3 left-4 top-2">
                      <img
                        src={icons.time}
                        width={13}
                        height={13}
                        loading="lazy"
                        alt="time"
                      />
                      {formatRuntime(item.runtime ?? 0)}
                    </span>
                    <span className="absolute z-20 flex items-center gap-3 right-4 top-2">
                      <img
                        src={icons.rait}
                        width={17}
                        height={16}
                        loading="lazy"
                        alt="star"
                      />
                      {item.vote_average.toFixed(1)}
                    </span>
                  </div>
                  <div className="flex flex-col items-start justify-between gap-2 md:flex-row sm:items-center">
                    <p className="flex-shrink-0 font-sans text-2xl font-semibold">
                      {item.title?.slice(0, 10)}
                    </p>
                    <ul className="flex items-center gap-3 md:flex-wrap md:justify-end">
                      {item.genres?.slice(0, 2).map((el) => (
                        <li
                          className="bg-red-600 rounded-2xl p-2.5"
                          key={el.id}
                        >
                          {el.name}
                        </li>
                      ))}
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
