import { useState, useEffect } from 'react';
import { fetchSalesData, fetchFilterOptions } from '../services/api';

export const useSalesData = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({});
  const [filterOptions, setFilterOptions] = useState(null);
  const [statistics, setStatistics] = useState(null);

  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({});
  const [sortBy, setSortBy] = useState('date');
  const [sortOrder, setSortOrder] = useState('desc');
  const [page, setPage] = useState(1);

  // Reset page to 1 when filters or search change
  useEffect(() => {
    setPage(1);
  }, [search, filters, sortBy, sortOrder]);

  // Fetch sales data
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
          currentPage: result.currentPage || 1,
          totalItems: result.totalItems || 0,
          itemsPerPage: result.itemsPerPage || 10
        });
        
        // Set statistics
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

  // Fetch filter options once on mount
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

  // Handler for sort changes
  const handleSortChange = (newSortBy, newSortOrder) => {
    setSortBy(newSortBy);
    setSortOrder(newSortOrder);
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
    page,
    setPage
  };
};
