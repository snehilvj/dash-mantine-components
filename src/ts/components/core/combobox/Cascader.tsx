import { Cascader as MantineCascader, MantineColor } from '@mantine/core';
import { useDebouncedValue, useDidUpdate } from '@mantine/hooks';
import { BoxProps } from 'props/box';
import { __ClearButtonProps } from 'props/button';
import { DashBaseProps, DebounceProps, PersistenceProps } from 'props/dash';
import { __BaseInputProps, ClearSectionMode } from 'props/input';
import { ScrollAreaProps } from 'props/scrollarea';
import { StylesApiProps } from 'props/styles';
import React, { useRef, useState } from 'react';
import { getLoadingState, setPersistence } from '../../../utils/dash3';
import { parseFuncProps } from '../../../utils/prop-functions';

interface CascaderOption {
    /** Option value, must be unique across the whole data tree */
    value: string;
    /** Option label, if not set `value` is used instead */
    label?: string;
    /** Nested options */
    children?: CascaderOption[];
    /** If set, the option cannot be selected or expanded */
    disabled?: boolean;
}

interface Props
    extends BoxProps,
        __BaseInputProps,
        StylesApiProps,
        DashBaseProps,
        DebounceProps,
        PersistenceProps {
    /** Hierarchical options data. Each option is a dict with `value`, optional `label`, optional `disabled` and optional nested `children` */
    data: CascaderOption[];
    /** Selected path from root to node, for example `["asia", "japan", "tokyo"]`. `None` when nothing is selected */
    value?: string[] | null;
    /** If set, any intermediate option can be selected, not only leaf options, `False` by default */
    changeOnSelect?: boolean;
    /** Determines whether the dropdown should be closed when a value is selected, defaults to `not allowDeselect` */
    closeOnSelect?: boolean;
    /** If set, the selected value can be deselected by selecting it again, `True` by default */
    allowDeselect?: boolean;
    /** If set, the check icon is displayed on the selected option, `True` by default */
    withCheckIcon?: boolean;
    /** Position of the check icon relative to the option label, `'right'` by default */
    checkIconPosition?: 'left' | 'right';
    /** Renders the dropdown as cascading columns. When `False`, options are rendered as a flat list of paths, the same way as search results (useful for narrow/mobile layouts), `True` by default */
    withColumns?: boolean;
    /** Determines how the next column is opened, `'click'` by default */
    expandTrigger?: 'click' | 'hover';
    /** Determines whether the next column stays open while the cursor moves toward it, applicable only when `expandTrigger="hover"`. Pass a dict to configure the safe polygon behavior, `True` by default */
    safeAreaPolygon?: boolean | object;
    /** If set, options can be searched by their flattened paths, `False` by default */
    searchable?: boolean;
    /** Search value, updated as the user types when `searchable` is set */
    searchValue?: string;
    /** A function to filter search results, matched against the full option path. See https://www.dash-mantine-components.com/functions-as-props */
    filter?: any;
    /** A function to render a search result row. See https://www.dash-mantine-components.com/functions-as-props */
    renderSearchOption?: any;
    /** A function to format the selected path displayed in the input, should return a string. See https://www.dash-mantine-components.com/functions-as-props */
    formatValue?: any;
    /** A function to render an option in the columns. See https://www.dash-mantine-components.com/functions-as-props */
    renderOption?: any;
    /** Path separator displayed in the input and search results, `'/'` by default */
    separator?: string;
    /** Width of each column */
    columnWidth?: number | string;
    /** Maximum number of columns (levels) displayed next to each other, deeper levels replace earlier ones, `3` by default */
    maxDisplayedLevels?: number;
    /** `aria-label` and `title` of the control that reveals levels hidden before the visible ones by `maxDisplayedLevels`, `'Show previous levels'` by default */
    previousLevelsControlLabel?: string;
    /** `aria-label` and `title` of the control that reveals levels hidden after the visible ones by `maxDisplayedLevels`, `'Show next levels'` by default */
    nextLevelsControlLabel?: string;
    /** Max height of a column before it becomes scrollable, `260` by default */
    maxDropdownHeight?: number | string;
    /** Message displayed when there are no options or search results */
    nothingFoundMessage?: React.ReactNode;
    /** If set, the clear button is displayed when a value is selected, `False` by default */
    clearable?: boolean;
    /** Determines how the clear button and `rightSection` are rendered, `'both'` by default */
    clearSectionMode?: ClearSectionMode;
    /** Props passed down to the clear button */
    clearButtonProps?: __ClearButtonProps;
    /** Props passed down to the underlying `Combobox` component */
    comboboxProps?: Record<string, any>;
    /** Props passed down to the dropdown `ScrollArea` */
    scrollAreaProps?: ScrollAreaProps;
    /** Controls the default chevron color */
    chevronColor?: MantineColor;
    /** Props passed down to the hidden input */
    hiddenInputProps?: object;
    /** Controlled dropdown opened state */
    dropdownOpened?: boolean;
    /** Opens the dropdown when the input is focused in `searchable` mode, `True` by default */
    openOnFocus?: boolean;
}

const isPathInData = (data: CascaderOption[], path: string[]) => {
    let level = data;
    for (const item of path) {
        const option = (level ?? []).find((o) => o.value === item);
        if (!option) {
            return false;
        }
        level = option.children;
    }
    return true;
};

/** Cascader - select a value from hierarchical data by drilling down through cascading columns */
const Cascader = ({
    setProps,
    persistence,
    persisted_props,
    persistence_type,
    loading_state,
    debounce = false,
    n_submit = 0,
    n_blur = 0,
    data = [],
    value,
    searchValue,
    comboboxProps,
    ...others
}: Props) => {
    const [selected, setSelected] = useState(value ?? null);
    const [searchVal, setSearchVal] = useState(searchValue ?? '');
    const inputRef = useRef(null);
    const isInputFocused = () => document.activeElement === inputRef.current;

    const debounceValue = typeof debounce === 'number' ? debounce : 0;
    const [debounced] = useDebouncedValue(selected, debounceValue);

    useDidUpdate(() => {
        if (typeof debounce === 'number' || debounce === false) {
            setProps({ value: debounced });
        }

        // Update the value prop when the clear button is clicked
        // while the input is not focused.
        if (!isInputFocused() && debounce === true) {
            setProps({ value: debounced });
        }
    }, [debounced]);

    useDidUpdate(() => {
        if (value !== debounced) {
            setSelected(value ?? null);
        }
    }, [value]);

    useDidUpdate(() => {
        if (Array.isArray(selected) && !isPathInData(data, selected)) {
            setSelected(null);
            setProps({ value: null });
        }
    }, [data]);

    useDidUpdate(() => {
        setSearchVal(searchValue ?? '');
    }, [searchValue]);

    useDidUpdate(() => {
        setProps({ searchValue: searchVal });
    }, [searchVal]);

    const handleKeyDown = (ev) => {
        if (ev.key === 'Enter') {
            setProps({
                n_submit: n_submit + 1,
                ...(debounce === true && { value: selected }),
            });
        }
    };

    const handleBlur = () => {
        setProps({
            n_blur: n_blur + 1,
            ...(debounce === true && { value: selected }),
        });
    };

    return (
        <MantineCascader
            ref={inputRef}
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...parseFuncProps('Cascader', others)}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            data={data}
            value={selected}
            onChange={setSelected}
            searchValue={searchVal}
            onSearchChange={setSearchVal}
            comboboxProps={{
                keepMountedMode: 'display-none',
                ...comboboxProps,
            }}
        />
    );
};

setPersistence(Cascader);

export default Cascader;
