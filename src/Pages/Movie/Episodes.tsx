import { icons } from "../../components/icons";
import type { ContentCard, Episode } from "../../types/media";

interface Props {
  data: ContentCard;
  currentTab: number | null;
  setCurrentTab: (value: number | null) => void;
  episodes: Episode[];
}

export default function Episodes({
  data,
  setCurrentTab,
  currentTab,
  episodes,
}: Props) {
  return (
    <div className="container flex flex-col gap-6 px-4 pb-16 mx-auto my-0">
      <div className="flex flex-col gap-8 ">
        <div className="grid grid-cols-2 lg:items-center sm:grid-cols-3 md:grid-cols-4 lg:flex lg:gap-3 lg:flex-wrap">
          {data.seasons?.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex items-center gap-3`}
            >
              <p
                className={`font-sans text-2xl font-medium ${currentTab === item.id ? " text-red-500" : "text-white"}`}
              >
                {item.name}
              </p>
              <img
                className={`object-contain max-w-full max-h-full transition ${currentTab === item.id ? "rotate-180 " : "rotate-0"}`}
                src={`${icons.tabArrow}`}
                width={22}
                height={13}
                loading="lazy"
                alt="arrow"
              />
            </button>
          ))}
        </div>
        <ul className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {episodes.map((ep) => (
            <li
              key={ep.id}
              className="flex items-center gap-3 px-3 py-2 text-black transition rounded-sm sm:py-4 bg-more hover:bg-red-500 hover:text-white"
            >
              <img
                className={`object-contain max-w-full max-h-full transition `}
                src={`${icons.epPlay}`}
                width={13}
                height={13}
                loading="lazy"
                alt="arrow"
              />
              Episode {ep.episode_number}: {ep.name.slice(0, 30)}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
