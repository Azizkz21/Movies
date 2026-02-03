import { Link } from "react-router-dom";
import { icons } from "../../components/icons";
import { formatRuntime } from "../../Function/formatRuntime";
import type { ContentCard } from "../../types/media";

interface Props {
  newMovies: ContentCard[];
}

export default function NewReleaseMovies({ newMovies }: Props) {
  return (
    <section className="pb-16">
      <div className="container flex flex-col gap-6 px-4 mx-auto my-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-sans text-2xl font-bold">New Release - Movies</h2>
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
        <ul className="grid grid-cols-1 gap-8 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2">
          {newMovies.length > 0 &&
            newMovies.map((item) => (
              <li  key={item.id}>
                <Link to={`detailsPage/movie/${item.id}`} className="flex flex-col gap-4 transition group">
                  <div className="relative overflow-hidden transition rounded-xl after:absolute after:inset-0 after:bg-black/30 after:z-10">
                    <img
                      className="object-cover w-full transition rounded-xl h-344h group-hover:scale-110"
                      src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
                      width={256}
                      height={344}
                      loading="lazy"
                      alt={`${item.title}`}
                    />
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <p className="flex-shrink-0 font-sans text-base font-medium">
                      {item.title?.slice(0, 10)}
                    </p>
                    <ul className="flex items-center gap-3">
                      <li className="p-1 bg-red-600 rounded-md">HD</li>
                      <li className="flex items-center gap-1 p-1 border-2 border-red-600 rounded-md">
                        <img
                          src={icons.time}
                          width={13}
                          height={13}
                          loading="lazy"
                          alt="time"
                        />
                          {formatRuntime(item.runtime ?? 0)}
                        </li>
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
