import { useState, useEffect } from 'react';
import { fetchSalesData, fetchFilterOptions } from '../services/api';

export const useSalesData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});
  const [filterOptions, setFilterOptions] = useState(null);

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const result = await fetchSalesData({
          search,
          filters: Object.keys(filters).length > 0 ? filters : null,
          sortBy,
          sortOrder,
          page
        });
        setData(result.data);
        setPagination({
          totalPages: result.totalPages,
          currentPage: result.currentPage,
          totalItems: result.totalItems
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [search, filters, sortBy, sortOrder, page]);

  useEffect(() => {
    fetchFilterOptions().then(setFilterOptions);
  }, []);

  return {
    data,
    loading,
    error,
    pagination,
    filterOptions,
    search,
    setSearch,
    filters,
    setFilters,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    page,
    setPage
  };
};
