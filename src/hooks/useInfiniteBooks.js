import { useInfiniteQuery } from "@tanstack/react-query";
import { searchBooks } from "../lib/openLibrary";

export const useInfiniteBooks = (query) => {
  return useInfiniteQuery({
    queryKey: ["books", query],
    queryFn: ({ pageParam }) => searchBooks({ pageParam, query }),
    getNextPageParam: (lastPage) => (lastPage.hasMore ? lastPage.nextPage : undefined),
  });
};
