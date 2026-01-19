export const searchBooks = async ({ pageParam = 1, query = "science" }) => {
  const res = await fetch(
    `https://openlibrary.org/search.json?q=${query}&page=${pageParam}`
  );

  if (!res.ok) throw new Error("Failed to fetch books");

  const data = await res.json();

  return {
    docs: data.docs,
    nextPage: pageParam + 1,
    hasMore: data.docs.length > 0,
  };
};
