export function matchesSearch(item, query, keys) {
  const term = String(query ?? '').trim().toLowerCase();
  if (!term) return true;
  return keys.some((key) => String(item[key] ?? '').toLowerCase().includes(term));
}

export function compareValues(a, b) {
  if (typeof a === 'number' && typeof b === 'number') return a - b;
  return String(a ?? '').localeCompare(String(b ?? ''), undefined, {
    numeric: true,
    sensitivity: 'base',
  });
}

export function sortBy(items, key, direction) {
  if (!key || !direction || direction === 'NONE') return items;
  const dir = direction === 'DESC' ? -1 : 1;
  return [...items].sort((left, right) => compareValues(left[key], right[key]) * dir);
}

/** Cycle a column through ascending, descending, then unsorted. */
export function nextSort(current, key) {
  if (current.key !== key || current.direction === 'NONE') {
    return { key, direction: 'ASC' };
  }
  if (current.direction === 'ASC') return { key, direction: 'DESC' };
  return { key: null, direction: 'NONE' };
}

export function paginate(items, page, pageSize) {
  const size = pageSize > 0 ? pageSize : 1;
  const pageCount = Math.max(1, Math.ceil(items.length / size) || 1);
  const safePage = Math.min(Math.max(page, 1), pageCount);
  const start = (safePage - 1) * size;
  return {
    page: safePage,
    pageCount,
    rows: items.slice(start, start + size),
  };
}

export function uniqueSorted(items, key) {
  return [...new Set(items.map((item) => item[key]).filter((value) => value != null && value !== ''))].sort(
    (left, right) => String(left).localeCompare(String(right))
  );
}

export function withAllOption(values, allLabel) {
  return [{ id: 'all', text: allLabel }, ...values.map((value) => ({ id: value, text: value }))];
}
