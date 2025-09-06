import { useState, useEffect, useRef } from 'react';
import FilterListItem from './FilterListItem_New';
import SelectAllItem from './SelectAllItem_New';
import EventStack from './lib/eventStack';
import FilterIcon from './FilterIcon_New';
import { isUndefined } from './lib/util';

const FilterList = ({ filterRows, resetRows, filterkey, itemDisplayValueFunc, filterList = [], selectAllFilters = false, alignleft = 'false', showsearch }) => {

  //console.log("FilterList");
  const [showFilter, setShowFilter] = useState(false);
  const [searchEnabled, setSearchEnabled] = useState(false);
  const filterIconRef = useRef(null);

  useEffect(() => {
    EventStack.sub('click', handleOutsideClick);
    return () => {
      EventStack.unsub('click', handleOutsideClick);
    };
  }, []);

  const handleOutsideClick = (e) => {
    if (filterIconRef.current && !filterIconRef.current.contains(e.target)) {
      setShowFilter(false);
    }
  };

  const handleFilterUpdated = (index) => {
    const item = filterList[index];
    if (!isUndefined(item)) {
      const newState = !item.selected;
      filterRows(item.key, filterkey, !newState, itemDisplayValueFunc);
    }
  };

  const handleSelectAllClicked = () => {
    if (searchEnabled) return;

    const newSelectAllState = !selectAllFilters;
    const visibleKeys = filterList
      .filter(item => item.visible && (newSelectAllState ? !item.selected : item.selected))
      .map(item => item.key);

    resetRows(visibleKeys, filterkey, newSelectAllState, itemDisplayValueFunc);
  };

  const filterActive = !selectAllFilters || showFilter;
  const filterListClass = `${alignleft === 'true' ? 'align-left ' : ''}filter-list`;

  if (filterList.length <= 1) {
    return <div style={{ display: 'none' }} />;
  }

  return (
    <div className="table-filter-parent" ref={filterIconRef}>
      <FilterIcon iconClicked={() => setShowFilter(prev => !prev)} selected={filterActive} />
      {showFilter && (
        <div className={filterListClass}>
          <SelectAllItem filterClicked={handleSelectAllClicked} selected={selectAllFilters} />
          {filterList.map((item, index) =>
            item.visible ? (
              <FilterListItem
                key={`item_${index}`}
                filterClicked={() => handleFilterUpdated(index)}
                index={index}
                label={item.display}
                selected={item.selected}
              />
            ) : null
          )}
        </div>
      )}
    </div>
  );
};


export default FilterList;
