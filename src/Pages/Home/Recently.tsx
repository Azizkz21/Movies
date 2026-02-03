import { Link } from "react-router-dom";
import { icons } from "../../components/icons";
import type { RecentlyTVList } from "../../types/media";
import { formatDate } from "../../Function/formatDate";

type RecentlyProps = { recentlyTV: RecentlyTVList[] };

export default function Recently({ recentlyTV }: RecentlyProps) {
  return (
    <section className="pb-16 pt-14">
      <div className="container flex flex-col gap-6 px-4 mx-auto my-0">
        <h2 className="font-sans text-2xl">Recently Updated</h2>
        <div className="flex items-center gap-14">
          <ul className="grid w-full grid-cols-1 gap-10 xl:grid-cols-4 lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-2">
            {recentlyTV.length > 0 &&
              recentlyTV.map((item) => (
                <li key={item.id} className="flex items-center gap-5">
                  <img
                    className="h-full"
                    src={
                      item.poster_path
                        ? `https://image.tmdb.org/t/p/original${item.poster_path}`
                        : `${icons.placeholder}`
                    }
                    width={64}
                    height={103}
                    loading="lazy"
                    alt="img"
                  />
                  <div className="flex flex-col">
                    <h4 className="">{item.name}</h4>
                    <div className="flex">
                      <p className="">Series/</p>
                      <p className="">S {item.number_of_seasons}/ </p>
                      <p className="">EP {item.number_of_episodes}</p>
                    </div>
                    <div className="flex">
                      <p className="">
                        {formatDate(item.first_air_date)}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
          </ul>

          <Link
            className="flex items-center justify-center hidden transition rounded-full size-88w bg-more shrink-0 hover:scale-110"
            to={"recentlySeries"}
          >
            <img
              src={icons.tvMore}
              width={36}
              height={32}
              loading="lazy"
              alt="img"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
