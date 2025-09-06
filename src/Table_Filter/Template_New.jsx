import React from 'react';
import FilterList from './FilterList_New';
import { isUndefined, isTypeArray } from './lib/util';
//import styles from './css/tableFilter.scss';
import "../tableFilter.css"
import { calculateFilterProps } from './lib/filter';

// const TableFilterRow = ({ children, filteredData, sortType, sortKey, rowComponent, rowClass, filterRows, filterMultipleRows, resetRows, sortRows }) => {

const Template = ({ children, filteredData, sortType, sortKey, rowComponent, rowClass, filterRows, filterMultipleRows, resetRows, sortRows }) => {
  const finalChildren = [];

  React.Children.forEach(children, (child, index) => { //Questi sono i th della tabella
    // console.log("child")
    // console.log(child);
    // console.log(child.props);
    // console.log(child.props.className);
    // console.log(child.props["data-filterkey"]);

    if (!isUndefined(child) && !isUndefined(child.props["filterkey"])) {
      // console.log("ciaoooooo");
      let childClass = child.props.className || 'apply-filter';
      let childChildren = child.props.children || [];
      // console.log("ggg");
      // console.log(childClass);

      if (!isTypeArray(childChildren)) {
        childChildren = [childChildren];
      }
      // console.log("childChildren");
      // console.log(childChildren);

      if (childClass && !childClass.includes('apply-filter')) {
        childClass += ' apply-filter';
      }

      const { filterkey, itemDisplayValueFunc, itemSortValueFunc } = child.props;

      const filterProps = calculateFilterProps({ filteredData, filterkey, itemDisplayValueFunc, itemSortValueFunc, sortKey, sortType }); 
      // console.log("filterProps");
      // console.log(filterProps);


      const filterListElement = (
        <FilterList 
          {...child.props}
          {...filterProps}
          key={`list_${index}`}
          filterRows={filterRows}
          filterMultipleRows={filterMultipleRows}
          resetRows={resetRows}
          sortRows={sortRows}
        />
      );

      if (child.props.filterAdded !== 'true') {
        childChildren.push(filterListElement);
      } else {
        childChildren[childChildren.length - 1] = filterListElement;
      }

      const clonedChild = React.cloneElement(child, {
        className: childClass,
        filteradded: 'true',
      }, childChildren);

      finalChildren.push(clonedChild);

    } else if (!isUndefined(child)) {
      finalChildren.push(React.cloneElement(child));
    }
  });

  const rowClassName = `${rowClass ? rowClass + ' ' : ''}table-filter-row`;

  return rowComponent ? React.cloneElement(rowComponent, { className: rowClassName }, finalChildren) : <tr className={rowClassName}>{finalChildren}</tr>;
};

// export default TableFilterRow;
export default Template;
