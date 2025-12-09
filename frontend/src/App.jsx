import React from 'react';
import { useSalesData } from './hooks/useSalesData';
import { Sidebar } from './components/Sidebar';
import { TopBarFilters } from './components/TopBarFilters';
import { StatsCards } from './components/StatsCards';
import { SalesTable } from './components/SalesTable';
import { Pagination } from './components/Pagination';
import { SearchBar } from './components/SearchBar';
import './styles/exact-styles.css';

function App() {
  const {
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
    handleSortChange,
    page,
    setPage
  } = useSalesData();

  return (
    <div className="app-layout">
      <Sidebar />
      
      <div className="main-content-area">
        <TopBarFilters
          filters={filters}
          filterOptions={filterOptions}
          onFilterChange={setFilters}
          onSortChange={handleSortChange}
        />

        <div className="search-section">
          <SearchBar search={search} onSearch={setSearch} />
        </div>

        <StatsCards statistics={statistics} />

        <div className="table-section">
          {error ? (
            <div className="error-container">
              <p>⚠️ Error: {error}</p>
            </div>
          ) : (
            <SalesTable data={data} loading={loading} />
          )}
        </div>

        <div className="pagination-section">
          <div className="pagination-info">
            Showing {data.length} of {pagination.totalItems || 0} results
            {Object.values(filters).some(v => Array.isArray(v) && v.length > 0) && (
              <span className="filter-badge"> (Filtered)</span>
            )}
          </div>
          <Pagination pagination={pagination} page={page} onPageChange={setPage} />
        </div>
      </div>
    </div>
  );
}

export default App;
