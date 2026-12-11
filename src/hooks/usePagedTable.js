import { useMemo, useState } from 'react';
import { nextSort, paginate, sortBy } from '../utils/tableQuery';

/**
 * Sort and paginate an already-filtered list.
 * The page resets to 1 when the set of row ids changes (a new filter or search).
 */
export function usePagedTable(items, initialPageSize = 5) {
  const [sort, setSort] = useState({ key: null, direction: 'NONE' });
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  const signature = items.map((item) => item.id).join('|');
  const [seenSignature, setSeenSignature] = useState(signature);
  const signatureChanged = signature !== seenSignature;
  if (signatureChanged) {
    setSeenSignature(signature);
    setPage(1);
  }

  const currentPage = signatureChanged ? 1 : page;
  const sorted = useMemo(() => sortBy(items, sort.key, sort.direction), [items, sort]);
  const { page: safePage, rows } = paginate(sorted, currentPage, pageSize);

  return {
    sort,
    onSort: (key) => {
      setSort((current) => nextSort(current, key));
      setPage(1);
    },
    page: safePage,
    pageSize,
    rows,
    total: sorted.length,
    onPaginationChange: ({ page: nextPage, pageSize: nextSize }) => {
      setPage(nextPage);
      setPageSize(nextSize);
    },
  };
}
