const ITEMS_PER_PAGE = 10;

const paginate = (data, page = 1) => {
  const startIndex = (page - 1) * ITEMS_PER_PAGE;
  const endIndex = startIndex + ITEMS_PER_PAGE;

  return {
    data: data.slice(startIndex, endIndex),
    totalItems: data.length,
    totalPages: Math.ceil(data.length / ITEMS_PER_PAGE),
    currentPage: page,
    itemsPerPage: ITEMS_PER_PAGE
  };
};

module.exports = { paginate };
