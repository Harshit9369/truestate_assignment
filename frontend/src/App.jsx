import React from 'react';
import { useSalesData } from './hooks/useSalesData';
import { SearchBar } from './components/SearchBar';
import { FilterPanel } from './components/FilterPanel';
import { SortControl } from './components/SortControl';
import { SalesTable } from './components/SalesTable';
import { Pagination } from './components/Pagination';

function App() {
  const {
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
  } = useSalesData();

  if (error) return <div style={styles.error}>Error: {error}</div>;

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>📊 Sales Management System</h1>
      </header>

      <div style={styles.content}>
        <aside style={styles.sidebar}>
          {filterOptions && (
            <FilterPanel
              filterOptions={filterOptions}
              filters={filters}
              onFilterChange={setFilters}
            />
          )}
        </aside>

        <main style={styles.main}>
          <SearchBar search={search} onSearch={setSearch} />
          <SortControl sortBy={sortBy} sortOrder={sortOrder} onSortChange={(by, order) => { setSortBy(by); setSortOrder(order); }} />
          <SalesTable data={data} loading={loading} />
          <Pagination pagination={pagination} onPageChange={setPage} />
        </main>
      </div>
    </div>
  );
}

const styles = {
  container: { fontFamily: 'system-ui, -apple-system, sans-serif', backgroundColor: '#fff' },
  header: { padding: '20px', backgroundColor: '#1e3a8a', color: 'white', textAlign: 'center' },
  content: { display: 'flex', maxWidth: '1400px', margin: '0 auto' },
  sidebar: { width: '250px', padding: '20px', backgroundColor: '#f5f5f5', borderRight: '1px solid #ddd' },
  main: { flex: 1, padding: '20px' },
  error: { color: 'red', padding: '20px', textAlign: 'center' }
};

export default App;
