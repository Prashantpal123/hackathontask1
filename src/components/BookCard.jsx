import BookLogo from "../assets/booklogo.jpg";
export default function BookCard({ book }) {
  const cover = book.cover_i
    ? `https://covers.openlibrary.org/b/id/${book.cover_i}-L.jpg`
    : BookLogo;

  return (
    <div className="group  relative bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-1 hover:scale-[1.02] transition-all duration-300">

      {/* Cover Image */}
      <div className="w-full aspect-[2/3] overflow-hidden">
        <img
          src={cover}
          alt={book.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Content */}
      <div className="p-3 space-y-1">

        {/* Title */}
        <h3 className="font-bold text-sm line-clamp-2 text-gray-900 dark:text-gray-100">
          {book.title}
        </h3>

        {/* Authors */}
        <p className="text-xs text-gray-600 dark:text-gray-400 line-clamp-1">
          {book.author_name?.join(", ") || "Unknown Author"}
        </p>

        {/* Year */}
        <p className="text-xs text-gray-500">
          {book.first_publish_year || "----"}
        </p>

        {/* Subject Chips */}
        <div className="flex flex-wrap gap-1 mt-2">
          {book.subject?.slice(0, 3).map((sub) => (
            <span
              key={sub}
              className="text-[10px] bg-blue-100 dark:bg-blue-800 dark:text-white text-blue-700 px-2 py-0.5 rounded-full"
            >
              {sub}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
