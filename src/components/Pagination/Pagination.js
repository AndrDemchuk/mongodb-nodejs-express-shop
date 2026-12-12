import React from 'react';

import './Pagination.css';

const pagination = ({ currentPage, totalPages, onPageChange }) => {
  // Build the list of page numbers: 1, 2, ..., totalPages
  const pages = [];
  for (let page = 1; page <= totalPages; page++) {
    pages.push(page);
  }

  return (
    <nav className="pagination" aria-label="Products pages">
      <button
        className="pagination__button"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage <= 1}
      >
        Previous
      </button>
      {pages.map(page => (
        <button
          key={page}
          className={
            'pagination__button' +
            (page === currentPage ? ' pagination__button--active' : '')
          }
          onClick={() => onPageChange(page)}
          aria-current={page === currentPage ? 'page' : undefined}
        >
          {page}
        </button>
      ))}
      <button
        className="pagination__button"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage >= totalPages}
      >
        Next
      </button>
    </nav>
  );
};

export default pagination;
