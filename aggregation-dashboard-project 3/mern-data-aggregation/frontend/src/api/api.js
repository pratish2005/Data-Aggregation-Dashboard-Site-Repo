const BASE = process.env.REACT_APP_API_URL || 'http://localhost:5002/api';

export const aggregateAPI = {
  groups: () => fetch(`${BASE}/aggregate/groups`).then((r) => r.json()),
  sorted: () => fetch(`${BASE}/aggregate/sorted`).then((r) => r.json()),
  stats:  () => fetch(`${BASE}/aggregate/stats`).then((r) => r.json()),
};
