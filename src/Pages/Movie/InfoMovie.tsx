import { icons } from "../../components/icons";
import { formatRuntime } from "../../Function/formatRuntime";
import type { Cast, ContentCard } from "../../types/media";

interface Props {
  data: ContentCard;
  cast: Cast[];
}

export default function InfoMovie({ data, cast }: Props) {
  const releaseYear = new Date(
    data.release_date || data.first_air_date || "",
  ).getFullYear();

  const releaseDate = new Date(data.release_date || data.first_air_date || "")
    .toLocaleDateString("en-US", {
      month: "long",
      day: "2-digit",
      year: "numeric",
    })
    .replace(",", "");

  return (
    <section className="pb-16 pt-14">
      <div className="container flex flex-col gap-6 px-4 mx-auto">
        <div className="flex flex-col items-center gap-8 lg:flex-row">
          {/* Poster */}
          <img
            className="w-full object-cover rounded-xl lg:w-[352px]"
            src={`https://image.tmdb.org/t/p/original${data.poster_path}`}
            width={352}
            height={570}
            alt={data.title || data.name}
          />

          {/* Info */}
          <div className="flex flex-col w-full break-words">
            <h1 className="mb-10 text-4xl font-semibold">
              {data.title || data.name}
            </h1>

            {/* Genres + Meta */}
            <div className="flex flex-col gap-3 mb-6 xl:flex-row xl:items-center">
              <ul className="flex flex-wrap items-center gap-3">
                {data.genres?.map((genre) => (
                  <li
                    key={genre.id}
                    className="p-1.5 bg-white rounded-2xl sm:p-2.5"
                  >
                    <p className="text-sm text-black sm:text-base">
                      {genre.name}
                    </p>
                  </li>
                ))}
              </ul>

              <div className="flex items-center gap-4">
                <span className="flex items-center gap-2">
                  <img src={icons.calc} width={16} height={16} alt="calendar" />
                  {releaseYear}
                </span>

                {typeof data.runtime === "number" && (
                  <span className="flex items-center gap-2">
                    <img src={icons.time} width={13} height={13} alt="time" />
                    {formatRuntime(data.runtime)}
                  </span>
                )}

                <span className="flex items-center gap-2">
                  <img src={icons.rait} width={17} height={16} alt="star" />
                  {data.vote_average.toFixed(1)}
                </span>
              </div>
            </div>

            {/* Overview */}
            <p className="mb-10 text-sm sm:text-base">{data.overview}</p>

            {/* Details */}
            <ul className="flex flex-col gap-3">
              <li className="flex gap-4">
                <p>Country</p>
                <span>:</span>
                <div>
                  {data.production_countries?.slice(0, 1).map((item) => (
                    <p key={item.iso_3166_1}>{item.name.slice(0, 13)}</p>
                  ))}
                </div>
              </li>

              <li className="flex gap-4">
                <p>Genre</p>
                <span>:</span>
                <div className="flex flex-wrap gap-1">
                  {data.genres?.map((item) => (
                    <span key={item.id}>{item.name}</span>
                  ))}
                </div>
              </li>

              <li className="flex gap-4">
                <p>Date Release</p>
                <span>:</span>
                <p>{releaseDate}</p>
              </li>

              <li className="flex gap-4">
                <p>Production</p>
                <span>:</span>
                <div>
                  {data.production_companies?.slice(0, 1).map((item) => (
                    <p key={item.id}>{item.name.slice(0, 13)}</p>
                  ))}
                </div>
              </li>

              {cast.length > 0 && (
                <li className="flex gap-4">
                  <p>Cast</p>
                  <span>:</span>
                  <div>
                    {cast.slice(0, 6).map((item) => (
                      <span key={item.id}>{item.name}, </span>
                    ))}
                  </div>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
