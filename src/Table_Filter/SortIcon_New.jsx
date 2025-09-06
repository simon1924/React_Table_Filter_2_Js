import React from 'react';
import { isUndefined } from './lib/util';

const SortIcon = ({ sort, sortType }) => {
  const sortClass = !isUndefined(sortType) ? ` ${sortType}` : '';
  const className = `sort-parent clear-fix${sortClass}`;

  return (
    <div className={className} onClick={sort}>
      <div className="dsc table-filter-arrow"></div>
      <div className="asc table-filter-arrow"></div>
    </div>
  );
};

export default SortIcon;
