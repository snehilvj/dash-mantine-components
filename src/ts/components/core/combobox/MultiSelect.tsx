import { MultiSelect as MantineMultiSelect } from '@mantine/core';
import {
    useDebouncedValue,
    useDidUpdate,
    useFocusWithin,
} from '@mantine/hooks';
import { BoxProps } from 'props/box';
import { ComboboxLikeProps } from 'props/combobox';
import { DashBaseProps, PersistenceProps, DebounceProps } from 'props/dash';
import { __ClearButtonProps } from 'props/button';
import { __BaseInputProps, ClearSectionMode } from 'props/input';
import { ScrollAreaProps } from 'props/scrollarea';
import { StylesApiProps } from 'props/styles';
import React, { useState } from 'react';
import { filterSelected } from '../../../utils/combobox';
import { setPersistence, getLoadingState } from '../../../utils/dash3';
import { parseFuncProps } from '../../../utils/prop-functions';

interface Props
    extends BoxProps,
        __BaseInputProps,
        ComboboxLikeProps,
        StylesApiProps,
        DashBaseProps,
        DebounceProps,
        PersistenceProps {
    /** Controlled component value */
    value?: string[];
    /** Controlled search value */
    searchValue?: string;
    /** Maximum number of values, `Infinity` by default */
    maxValues?: number;
    /** Determines whether the select should be searchable, `false` by default */
    searchable?: boolean;
    /** Message displayed when no option matched current search query, only applicable when `searchable` prop is set */
    nothingFoundMessage?: React.ReactNode;
    /** Determines whether check icon should be displayed near the selected option label, `true` by default */
    withCheckIcon?: boolean;
    /** If set, unchecked labels are aligned with the checked one @default `false` */
    withAlignedLabels?: boolean;
    /** Position of the check icon relative to the option label, `'left'` by default */
    checkIconPosition?: 'left' | 'right';
    /** Determines whether picked options should be removed from the options list, `false` by default */
    hidePickedOptions?: boolean;
    /** Determines whether the clear button should be displayed in the right section when the component has value, `false` by default */
    clearable?: boolean;
    /** Props passed down to the clear button */
    clearButtonProps?: __ClearButtonProps;
    /** Props passed down to the hidden input */
    hiddenInputProps?: object;
    /** Divider used to separate values in the hidden input `value` attribute, `','` by default */
    hiddenInputValuesDivider?: string;
    /** Props passed down to the underlying `ScrollArea` component in the dropdown */
    scrollAreaProps?: ScrollAreaProps;
    /** Clear search value when item is selected. Default True */
    clearSearchOnChange?: boolean;
    /** If set, the dropdown opens when the input receives focus default `True` */
    openOnFocus?: boolean;
    /** If set, selected values can be reordered by dragging pills. Disabled when `disabled` or `readOnly` is set. @default false */
    withPillsReorder?: boolean;
    /** A function to render content of the pill.  See https://www.dash-mantine-components.com/functions-as-props */
    renderPill?: any;
    /** Determines how the clear button and rightSection are rendered default 'both' */
    clearSectionMode?: ClearSectionMode;
}

/** MultiSelect - Custom searchable multi select */
const MultiSelect = ({
    setProps,
    persistence,
    persisted_props,
    persistence_type,
    loading_state,
    debounce = false,
    n_submit = 0,
    n_blur = 0,
    data = [],
    value = [],
    comboboxProps,
    ...others
}: Props) => {
    if (value != null && !Array.isArray(value)) {
        throw new Error('MultiSelect: `value` must be a list');
    }
    const [selected, setSelected] = useState(value ?? []);
    const [options, setOptions] = useState(data ?? []);
    const { ref, focused } = useFocusWithin();

    const debounceValue = typeof debounce === 'number' ? debounce : 0;
    const [debounced] = useDebouncedValue(selected, debounceValue);

    useDidUpdate(() => {
        if (typeof debounce === 'number' || debounce === false) {
            setProps({ value: debounced });
        }

        // Update the value prop if an item is removed by clicking the "x" on the pill,
        // even if the input is not focused at the time
        if (!focused && debounce === true) {
            setProps({ value: debounced });
        }
    }, [debounced]);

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

    useDidUpdate(() => {
        const newOptions = Array.isArray(data) ? data : [];
        setOptions(newOptions);

        const rawValue = Array.isArray(value) ? value : [];
        const newSelected = filterSelected(newOptions, rawValue) ?? [];
        setSelected(newSelected);

        setProps({ value: newSelected });
    }, [data]);

    useDidUpdate(() => {
        if (value !== debounced) {
            setSelected(value ?? []);
        }
    }, [value]);

    const handleSearchChange = (newSearchVal) => {
        setProps({ searchValue: newSearchVal });
    };

    return (
        // display: contents lets the Mantine root be the flex item of the parent
        <div ref={ref} style={{ display: 'contents' }}>
            <MantineMultiSelect
                data-dash-is-loading={
                    getLoadingState(loading_state) || undefined
                }
                {...parseFuncProps('MultiSelect', others)}
                onKeyDown={handleKeyDown}
                onBlur={handleBlur}
                data={options}
                onChange={setSelected}
                value={selected}
                onSearchChange={handleSearchChange}
                comboboxProps={{
                    keepMountedMode: 'display-none',
                    ...comboboxProps,
                }}
            />
        </div>
    );
};

setPersistence(MultiSelect);

export default MultiSelect;
