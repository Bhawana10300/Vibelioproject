export const smartSearch = (query, items) => {
  if (!query) return items;

  return items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.tags.toLowerCase().includes(query.toLowerCase())
  );
};