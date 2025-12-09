const API_BASE_URL = 'https://truestate-assignment-iekd.onrender.com/api';

export const fetchSalesData = async (params) => {
  const queryParams = new URLSearchParams();

  if (params.search) queryParams.append('search', params.search);
  if (params.filters) queryParams.append('filters', JSON.stringify(params.filters));
  if (params.sortBy) queryParams.append('sortBy', params.sortBy);
  if (params.sortOrder) queryParams.append('sortOrder', params.sortOrder);
  if (params.page) queryParams.append('page', params.page);

  const response = await fetch(`${API_BASE_URL}/sales?${queryParams}`);
  console.log("response:", response);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return response.json();
};

export const fetchFilterOptions = async () => {
  const response = await fetch(`${API_BASE_URL}/filter-options`);
  if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
  return response.json();
};
