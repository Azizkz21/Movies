import { Link } from "react-router-dom";
import { icons } from "../../components/icons";
import type { ContentCard } from "../../types/media";

type Props = {
  newTv: ContentCard[];
};

export default function NewReleaseSeries({ newTv }: Props) {
  return (
    <section className="pb-16">
      <div className="container flex flex-col gap-6 px-4 mx-auto my-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-sans text-2xl font-bold">New Release - Series</h2>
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
          {newTv.length > 0 &&
            newTv.map((item) => (
              <li key={item.id}>
                <Link
                  to={`detailsPage/tv/${item.id}`}
                  className="flex flex-col gap-4 transition group"
                >
                  <div className="relative overflow-hidden rounded-xl after:absolute after:inset-0 after:bg-black/30 after:z-10">
                    <img
                      className="object-cover w-full transition rounded-xl h-344h group-hover:scale-110"
                      src={`https://image.tmdb.org/t/p/original${item.poster_path}`}
                      width={256}
                      height={344}
                      loading="lazy"
                      alt={`${item.name}`}
                    />
                    {item.seasons?.slice(-1).map((item) => (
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
                      {item.name?.slice(0, 10)}
                    </p>
                    <ul className="flex items-center gap-1">
                      <li className="p-1 bg-red-600 rounded-md">HD</li>
                      {item.seasons?.slice(-1).map((item) => (
                        <li
                          className="flex items-center gap-1 p-1 border-2 border-red-600 rounded-md"
                          key={item.id}
                        >
                          Season {item.season_number}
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
