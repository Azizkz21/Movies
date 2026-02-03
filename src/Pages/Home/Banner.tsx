import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import { icons } from "../../components/icons";
import { getGenreNames } from "../../Function/getGenreNames";
import type { Genre,  TrendingBanner } from "../../types/media";

interface BannerProps {
  hero: TrendingBanner[];
  genreM: Genre[];
  genreTV: Genre[];
}

export default function Banner({ hero, genreM, genreTV }: BannerProps) {
  return (
    <Swiper
      slidesPerView={1}
      modules={[Pagination]}
      pagination={{ clickable: true }}
      className="w-full h-500h md:h-744h"
    >
      {hero.length > 0 &&
        hero.slice(0, 5).map((item) => (
          <SwiperSlide
            className="relative flex items-center justify-center text-white after:absolute after:inset-0 after:bg-black/30 after:z-10"
            key={item.id}
          >
            <div className="relative z-20 flex items-end h-full pb-16 sm:pb-20">
              <div className="container px-4 mx-auto mt-auto">
                <div className="w-full max-w-626w">
                  <h2 className="mb-2 font-sans text-3xl font-bold text-white ">
                    {item.name || item.title}
                  </h2>
                  <div className="flex flex-col items-start gap-3 mb-2 sm:items-center sm:flex-row">
                    <ul className="flex flex-wrap items-center gap-3">
                      {getGenreNames(genreM, genreTV, item.genre_ids).map(
                        (el: string, i: number) => (
                          <li className="p-1.5 bg-white rounded-2xl sm:p-2.5" key={i}>
                            <p className="text-sm text-black sm:text-base">{el}</p>
                          </li>
                        )
                      )}
                    </ul>
                    <div className="flex items-center gap-2">
                      <span className="flex items-center gap-3">
                        <img
                          src={icons.calc}
                          width={16}
                          height={16}
                          alt="calendar"
                        />
                        {new Date(
                          item.release_date || item.first_air_date || ""
                        ).getFullYear()}
                      </span>

                      <span className="flex items-center gap-3">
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
                  </div>

                  <p className="text-sm text-white sm:text-base">{item.overview}</p>
                </div>
              </div>
            </div>

            <img
              src={`https://image.tmdb.org/t/p/original${item.backdrop_path}`}
              alt={item.name || item.title}
              className="absolute inset-0 object-cover w-full h-full -z-10"
            />
          </SwiperSlide>
        ))}
    </Swiper>
  );
}
