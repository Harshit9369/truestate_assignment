const applySearch = (data, searchTerm) => {
  if (!searchTerm) return data;

  const term = searchTerm.toLowerCase();

  return data.filter(item => {
    const name = typeof item.customerName === 'string'
      ? item.customerName.toLowerCase()
      : '';

    const phone = typeof item.phoneNumber === 'string'
      ? item.phoneNumber
      : '';

    return name.includes(term) || phone.includes(term);
  });
};

const applyFilters = (data, filters) => {
  let filtered = [...data];

  if (filters.regions?.length) {
    filtered = filtered.filter(item =>
      filters.regions.includes(item.customerRegion)
    );
  }

  if (filters.genders?.length) {
    filtered = filtered.filter(item =>
      filters.genders.includes(item.gender)
    );
  }

  if (filters.ageRange) {
    const min = Number(filters.ageRange.min);
    const max = Number(filters.ageRange.max);

    filtered = filtered.filter(item => {
      const age = Number(item.age);
      return Number.isFinite(age) && age >= min && age <= max;
    });
  }

  if (filters.categories?.length) {
    filtered = filtered.filter(item =>
      filters.categories.includes(item.productCategory)
    );
  }

  if (filters.tags?.length) {
    filtered = filtered.filter(item =>
      typeof item.tags === 'string' &&
      filters.tags.some(tag => item.tags.includes(tag))
    );
  }

  if (filters.paymentMethods?.length) {
    filtered = filtered.filter(item =>
      filters.paymentMethods.includes(item.paymentMethod)
    );
  }

  if (filters.dateRange?.startDate && filters.dateRange?.endDate) {
    const start = new Date(filters.dateRange.startDate);
    const end = new Date(filters.dateRange.endDate);

    filtered = filtered.filter(item => {
      const itemDate = new Date(item.date);
      return itemDate >= start && itemDate <= end;
    });
  }

  return filtered;
};

const applySorting = (data, sortBy, sortOrder = 'asc') => {
  const sorted = [...data];

  if (!sortBy) return sorted;

  switch (sortBy) {
    case 'date':
      sorted.sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        return sortOrder === 'desc' ? dateB - dateA : dateA - dateB;
      });
      break;

    case 'quantity':
      sorted.sort((a, b) =>
        sortOrder === 'asc'
          ? Number(a.quantity) - Number(b.quantity)
          : Number(b.quantity) - Number(a.quantity)
      );
      break;

    case 'customerName':
      sorted.sort((a, b) => {
        const nameA = typeof a.customerName === 'string'
          ? a.customerName.toLowerCase()
          : '';

        const nameB = typeof b.customerName === 'string'
          ? b.customerName.toLowerCase()
          : '';

        return sortOrder === 'asc'
          ? nameA.localeCompare(nameB)
          : nameB.localeCompare(nameA);
      });
      break;

    default:
      break;
  }

  return sorted;
};

module.exports = {
  applySearch,
  applyFilters,
  applySorting
};
