import React, { useState, useEffect, useCallback } from 'react';
import Template from './Template_New.jsx';
import { isUndefined } from './lib/util'; //controllato
import { filterAction, filterActions, filtersReset } from './lib/filter';
import { sortAction } from './lib/sort';

const TableFilter = ({ rows = [], initialFilters = {}, onFilterUpdate, children }) => {

    // console.log(rows);
    //console.log(initialFilters);
    
    // const [currentFilters, setCurrentFilters] = useState(initialFilters);
    const [currentFilters, setCurrentFilters] = useState();
    const [initialData, setInitialData] = useState([]);
    const [filteredData, setFilteredData] = useState([]);
    const [sortKey, setSortKey] = useState(undefined);
    const [sortType, setSortType] = useState(undefined);

    // Apply initial filters on mount
    useEffect(() => {
        //console.log(rows);
        const filteredRows = applyInitialFilters(rows);
        // console.log("ssssss");
        // console.log(filteredRows);
        const data = createData(filteredRows);
        setInitialData(data.initialData);
        setFilteredData(data.filteredData);
    }, [rows]);

    const createData = (rows = []) => {
        // console.log("createData Rows");
        // console.log(rows);
        const initial = rows.map(item => ({ ...item }));
        // console.log("initial");
        // console.log(initial);
        const filtered = rows.map(item => ({ ...item }));
        //console.log({ initialData: initial, filteredData: filtered }); //ottengo due array identici con tutti i valori all'interno
        return { initialData: initial, filteredData: filtered };
    };

    const getValueFunctionForKey = (filterKey) => {
        let valueFunc;
        React.Children.forEach(children, (child) => {
            if (!isUndefined(child) && !isUndefined(child.props?.filterkey) && child.props.filterkey === filterKey) {
                valueFunc = child.props.itemDisplayValueFunc;
            }
        });
        return valueFunc;
    };

    const applyInitialFilters = (rows = []) => {
        if (!isUndefined(currentFilters) && Object.keys(currentFilters).length > 0) { //se i filtri non sono nulli procedi
            const filterKeys = Object.keys(currentFilters); //estrai le chiavi dei filtri
            let filteredArray;
            filterKeys.forEach((key) => { //cicliamo l'array delle chiavi e per ogni chiave
                const filterValues = currentFilters[key]; //prendo il valore di questa chiave, sembra che l'oggetto con i filtri sia diverso da come lo immaginavo, di sicuro è un array
                //console.log(filterValues); //filterValues deve essere un array
                const filtersToApply = filterValues.map(value => ({ key, value }));
                const result = filterActions(rows, filtersToApply, true, getValueFunctionForKey(key));
                //console.log("result");
                //console.log(result);

                filteredArray = result.filteredArray;
                rows = result.dataWithFilter;
            });
            onFilterUpdate?.(filteredArray, currentFilters);
        }
        return rows;
    };

    const updateCurrentFilter = useCallback((filter, add = true, key) => {
        setCurrentFilters(prev => {
            const updated = { ...prev };
            if (!updated[key]) updated[key] = [];
            if (add && !updated[key].includes(filter)) {
                updated[key].push(filter);
            } else if (!add && updated[key].includes(filter)) {
                updated[key] = updated[key].filter(f => f !== filter);
            }
            return updated;
        });
    }, []);

    const filterRows = (value, key, addFilter = true, valueFunc) => {
        if (!isUndefined(value) && !isUndefined(key)) {
            updateCurrentFilter(value, addFilter, key);
            const result = filterAction(filteredData, { key, value }, addFilter, valueFunc);
            if (!isUndefined(result)) {
                setFilteredData(result.dataWithFilter);
                onFilterUpdate?.(result.filteredArray, currentFilters);
            }
        }
    };

    const resetRows = (filterValues = [], key, selectAll = true, valueFunc) => {
        if (!isUndefined(key)) {
            const result = filtersReset(filteredData, filterValues, key, selectAll, valueFunc);
            if (!isUndefined(result)) {
                setFilteredData(result.dataWithFilter);
                onFilterUpdate?.(result.filteredArray, currentFilters);
            }
        }
    };

    const sortRows = (type, { valueFunc, caseSensitive = false, key } = {}) => {
        if (!isUndefined(type)) {
            const result = sortAction(filteredData, type, { valueFunc, caseSensitive, key });
            setFilteredData(result);
            setSortKey(key);
            setSortType(type);

            const filteredArray = result.filter(item =>
                isUndefined(item.appliedFilters) || Object.keys(item.appliedFilters).length === 0
            ).map(item => {
                const copy = { ...item };
                delete copy.appliedFilters;
                return copy;
            });

            onFilterUpdate?.(filteredArray, currentFilters);
        }
    };

    const reset = (newRows, resetFilters = true) => {
        const rowsToUse = resetFilters ? newRows : applyInitialFilters(newRows);
        setCurrentFilters(resetFilters ? {} : currentFilters);
        const data = createData(rowsToUse);
        setInitialData(data.initialData);
        setFilteredData(data.filteredData);
    };

    return Template({ filteredData, filterRows, resetRows, sortRows, reset, children });
};

export default TableFilter;
