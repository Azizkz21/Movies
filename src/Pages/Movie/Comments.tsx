import type { Dispatch, SetStateAction } from "react";
import { formatDate } from "../../Function/formatDate";
import { icons } from "../../components/icons";
import type { ReviewsType } from "../../types/media";

type Props = {
  name: string;
  setName: Dispatch<SetStateAction<string>>;
  content: string;
  setContent: Dispatch<SetStateAction<string>>;
  addReviews: () => void;
  reviews: ReviewsType[];
};

export default function Comments({
  name,
  setName,
  content,
  setContent,
  addReviews,
  reviews,
}: Props) {
  return (
    <div className="container px-4 pb-16 mx-auto my-0">
      <div className="flex flex-col max-w-5xl gap-6">
        <h2 className="font-sans text-2xl font-bold">Comments</h2>
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-6">
            <img
              className="object-cover rounded-full size-32 shrink-0"
              src={icons.anonym}
              width={128}
              height={128}
              loading="lazy"
              alt="anonym"
            />
            <form
              className="flex flex-col w-full gap-3"
              onSubmit={(e) => e.preventDefault()}
            >
              <label className="w-full" htmlFor="name">
                <input
                  className="w-full px-2 py-1 text-base text-black rounded-sm placeholder:text-gray-500"
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Name..."
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </label>
              <textarea
                className="w-full px-2 py-1 text-base text-black rounded-sm placeholder:text-gray-500"
                id="content"
                placeholder="Content..."
                name="Content"
                value={content}
                onChange={(e) => setContent(e.target.value)}
                required
              ></textarea>
              <button
                className="p-1 transition border-2 rounded-xl max-w-32"
                type="submit"
                onClick={addReviews}
              >
                add
              </button>
            </form>
          </div>
          {reviews.length > 0 ? (
            <ul className="flex flex-col gap-8">
              {reviews.map((item) => (
                <li className="flex items-start gap-6" key={item.id}>
                  {item.author_details.avatar_path ? (
                    <img
                      className="object-cover rounded-full size-32 shrink-0"
                      src={
                        item.author_details.avatar_path.startsWith("http") ||
                        !item.author_details.avatar_path.startsWith("/")
                          ? item.author_details.avatar_path
                          : `https://image.tmdb.org/t/p/original${item.author_details.avatar_path}`
                      }
                      width={128}
                      height={128}
                      loading="lazy"
                      alt={item.author}
                    />
                  ) : (
                    <img
                      className="object-cover rounded-full size-32 shrink-0"
                      src={icons.anonym}
                      width={128}
                      height={128}
                      loading="lazy"
                      alt="default-anonym"
                    />
                  )}
                  <div className="flex flex-col w-full gap-3">
                    <p className="font-sans text-base text-white">
                      {item.author}
                    </p>
                    <p className="font-sans text-base text-white">
                      {formatDate(item.created_at)}
                    </p>
                    <p className="font-sans text-base text-white">
                      {item.content.length > 150
                        ? `${item.content.slice(0, 150)}...`
                        : item.content}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xl font-bold ont-sans">No have comments</p>
          )}
        </div>
      </div>
    </div>
  );
}
