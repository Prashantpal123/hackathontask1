import { useState, useRef, useEffect } from "react";
import { useInfiniteBooks } from "../hooks/useInfiniteBooks";
import BookCard from "../components/BookCard";
import SkeletonCard from "../components/SkeletonCard";
import NoBooksFound from "../components/NoBooksFound";

export default function Library() {
  const sentinelRef = useRef(null);

  // get query from URL
  const getQuery = () => {
    const params = new URLSearchParams(window.location.search);
    return params.get("q") || "science";
  };

  const [query, setQuery] = useState(getQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(getQuery);

  const quickFilters = ["science", "mathematics", "history", "biology", "astronomy"];

  // debounce input
  useEffect(() => {
    const timeout = setTimeout(() => setDebouncedQuery(query), 400);
    return () => clearTimeout(timeout);
  }, [query]);

  // update URL when query changes
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    params.set("q", debouncedQuery);
    window.history.replaceState(null, "", `?${params.toString()}`);
  }, [debouncedQuery]);

  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, status, error } =
    useInfiniteBooks(debouncedQuery);

  // infinite scroll observer
  useEffect(() => {
    if (!hasNextPage) return;

    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) fetchNextPage();
    });

    if (sentinelRef.current) observer.observe(sentinelRef.current);
    return () => observer.disconnect();
  }, [fetchNextPage, hasNextPage]);

  const books = data?.pages.flatMap((page) => page.docs) || [];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-purple-50 dark:from-black dark:via-gray-900 dark:to-black px-4 py-6">

      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          📚 Infinite Library Explorer
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-400">
          Discover thousands of books from Open Library API
        </p>
      </div>

      <div className="max-w-xl mx-auto mb-4">
        <input
          type="text"
          placeholder="Search books..."
          className="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-700 shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {quickFilters.map((chip) => (
          <button
            key={chip}
            onClick={() => setQuery(chip)}
            className={`px-4 py-1.5 text-sm rounded-full shadow-sm transition-all
              ${query === chip
                ? "bg-blue-600 text-white scale-105"
                : "bg-white dark:bg-gray-800 hover:bg-blue-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
              }`}
          >
            {chip}
          </button>
        ))}
      </div>

      {status === "error" && (
        <p className="text-center text-red-500 text-sm">{error.message}</p>
      )}

      {status === "success" && books.length === 0 && (
        <NoBooksFound query={debouncedQuery} />
      )}

      <div className="max-w-7xl mx-auto grid grid-cols-2  md:grid-cols-3 lg:grid-cols-4 cursor-pointer gap-5">
        {status === "pending"
          ? Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)
          : books.map((book, i) => <BookCard key={i} book={book} />)}

        {isFetchingNextPage &&
          Array.from({ length: 5 }).map((_, i) => <SkeletonCard key={`loading-${i}`} />)}
      </div>

      {!hasNextPage && status === "success" && (
        <p className="text-center text-sm text-gray-400 mt-8">End of results</p>
      )}

      <div ref={sentinelRef} className="h-10"></div>
    </div>
  );
}
