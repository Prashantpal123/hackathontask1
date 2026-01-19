export default function NoBooksFound({ query }) {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 dark:from-gray-800 dark:via-gray-900 dark:to-black p-10 rounded-2xl shadow-xl text-center max-w-md w-full">

        <div className="text-6xl mb-4 animate-bounce">📚</div>

        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          No Books Found
        </h2>

        <p className="text-gray-600 dark:text-gray-400 mt-2">
          We couldn’t find anything for your search.
        </p>

        {query && (
          <p className="mt-3 text-sm text-gray-500 dark:text-gray-500">
            Query: <span className="font-semibold text-blue-600">{query}</span>
          </p>
        )}

        <div className="mt-6">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-full shadow-md transition-all"
          >
            🔍 Try Another Search
          </button>
        </div>
      </div>
    </div>
  );
}
