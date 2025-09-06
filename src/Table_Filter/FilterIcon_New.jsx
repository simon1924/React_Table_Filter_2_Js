import React from 'react';

const FilterIcon = ({ iconClicked, selected }) => {
  const className = `${selected ? 'selected ' : ''}table-filter-icon`;

  // const t = true;
  // const prova = `${t ? 'selected ' : ''}table-filter-icon`;
  //console.log(prova);
  return (
    <div onClick={iconClicked} className={className}></div>
  );
};



export default FilterIcon;
