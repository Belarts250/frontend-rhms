"use client";

import { useMemo } from "react";
import { usePortal } from "./portal-context";

export function useTablePagination<T>(key: string, items: T[], perPage = 6) {
  const { pagination } = usePortal();
  const totalPages = Math.max(1, Math.ceil(items.length / perPage));
  const page = Math.min(Math.max(pagination[key] || 1, 1), totalPages);
  const start = (page - 1) * perPage;

  return useMemo(
    () => ({ items: items.slice(start, start + perPage), page, totalPages, total: items.length, start, key }),
    [items, start, perPage, page, totalPages, key]
  );
}

export function TablePagination({
  pagination,
  itemLabel = "items",
}: {
  pagination: ReturnType<typeof useTablePagination>;
  itemLabel?: string;
}) {
  const { setPaginationPage } = usePortal();
  const { key, page, totalPages, total, start } = pagination;
  const end = Math.min(start + pagination.items.length, total);
  const visiblePages = totalPages <= 7
    ? Array.from({ length: totalPages }, (_, index) => index + 1)
    : Array.from(new Set([
      1,
      ...(page > 4 ? ["start-gap" as const] : []),
      ...Array.from({ length: 3 }, (_, index) => page + index - 1)
        .filter((number) => number > 1 && number < totalPages),
      ...(page < totalPages - 3 ? ["end-gap" as const] : []),
      totalPages,
    ]));

  return (
    <nav className="pagination" aria-label={`${itemLabel} pagination`}>
      <span>{total ? `Showing ${start + 1}–${end} of ${total}` : `0 ${itemLabel}`}</span>
      <div className="pager-buttons">
        <button className="page-btn" type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPaginationPage(key, page - 1)}>‹</button>
        {visiblePages.map((number) => typeof number === "number" ? (
          <button key={number} className={`page-btn ${number === page ? "active" : ""}`} type="button" aria-label={`Page ${number}`} aria-current={number === page ? "page" : undefined} onClick={() => setPaginationPage(key, number)}>{number}</button>
        ) : <span key={number} className="page-ellipsis" aria-hidden="true">…</span>)}
        <button className="page-btn" type="button" aria-label="Next page" disabled={page === totalPages} onClick={() => setPaginationPage(key, page + 1)}>›</button>
      </div>
    </nav>
  );
}
