export default function Footer() {
  return (
    <footer className="mt-auto bg-more">
      <div className="container flex flex-col gap-4 px-4 py-8 mx-auto my-0 text-black">
        <p className="text-lg font-semibold">Built with</p>
        <ul className="flex flex-wrap gap-2">
          {[
            "React",
            "TypeScript",
            "Vite",
            "React Router",
            "Tailwind CSS",
            "TMDB API",
            "Swiper",
          ].map((tech) => (
            <li
              key={tech}
              className="px-3 py-1 text-sm font-medium text-white bg-black rounded-full"
            >
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
