interface PaginationParams {
  page?: number;
  limit?: number;
}

export const getPagination = ({
  page = 1,
  limit = 9,
}: PaginationParams) => {
  const currentPage = Math.max(1, page);
  const perPage = Math.max(1, limit);

  const skip = (currentPage - 1) * perPage;

  return {
    currentPage,
    limit: perPage,
    skip,
  };
};