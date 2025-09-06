import React from 'react';

const SelectAllItem = ({ filterClicked, selected }) => {
  const checkBoxClass = `${selected ? 'selected ' : ''}filter-check-box`;

  return (
    <div className="filter-list-item" onClick={filterClicked}>
      <div className={checkBoxClass}></div>
      <div className="filter-label select-all-label">Select All</div>
    </div>
  );
};



export default SelectAllItem;
