import React from 'react';

const FilterListItem = ({ filterClicked, index, label, selected }) => {
  const checkBoxClass = `${selected ? 'selected ' : ''}filter-check-box`;

  const handleClick = () => {
    filterClicked(index);
  };

  return (
    <div className="filter-list-item ripple" onClick={handleClick}>
      <div className={checkBoxClass}></div>
      <div className="filter-label">{label}</div>
    </div>
  );
};



export default FilterListItem;
