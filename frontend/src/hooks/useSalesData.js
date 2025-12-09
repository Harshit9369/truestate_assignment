import { useState, useEffect } from 'react';
import { fetchSalesData, fetchFilterOptions } from '../services/api';

export const useSalesData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [pagination, setPagination] = useState({
    totalPages: 0,
    currentPage: 1,
    totalItems: 0,
    itemsPerPage: 10
  });

  const [filterOptions, setFilterOptions] = useState(null);
  const [statistics, setStatistics] = useState(null);

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');

  // ✅ SINGLE SOURCE OF TRUTH FOR PAGE
  const [page, setPage] = useState(1);

  // ✅ RESET PAGE ON FILTER / SORT / SEARCH CHANGE
  useEffect(() => {
    setPage(1);
  }, [search, filters, sortBy, sortOrder]);

  // ✅ FETCH SALES DATA
  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchSalesData({
          search,
          filters: Object.keys(filters).length > 0 ? filters : null,
          sortBy,
          sortOrder,
          page
        });

        setData(result.data || []);

        setPagination({
          totalPages: result.totalPages || 0,
          currentPage: result.currentPage || page,
          totalItems: result.totalItems || 0,
          itemsPerPage: result.itemsPerPage || 10
        });

        if (result.statistics) {
          setStatistics(result.statistics);
        }
      } catch (err) {
        console.error('Error fetching sales data:', err);
        setError(err.message || 'Failed to load data');
        setData([]);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [search, filters, sortBy, sortOrder, page]);

  // ✅ FETCH FILTER OPTIONS ONCE
  useEffect(() => {
    const loadFilterOptions = async () => {
      try {
        const options = await fetchFilterOptions();
        setFilterOptions(options);
      } catch (err) {
        console.error('Error fetching filter options:', err);
      }
    };

    loadFilterOptions();
  }, []);

  // ✅ SORT HANDLER
  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
  };

  // ✅ ✅ ✅ THIS IS THE CRITICAL ADDITION FOR NEW PAGINATION
  const handlePageChange = (newPage) => {
    setPage(newPage);
  };

  return {
    data,
    loading,
    error,
    pagination,
    filterOptions,
    statistics,

    search,
    setSearch,

    filters,
    setFilters,

    sortBy,
    setSortBy,

    sortOrder,
    setSortOrder,

    handleSortChange,

    // ✅ PAGINATION EXPORTS
    page,
    handlePageChange
  };
};
