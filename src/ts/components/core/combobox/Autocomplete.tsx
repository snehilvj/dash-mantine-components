import {
    ComboboxGenericData,
    Autocomplete as MantineAutocomplete,
} from '@mantine/core';
import { useDebouncedValue, useDidUpdate } from '@mantine/hooks';
import { BoxProps } from 'props/box';
import { ComboboxLikeProps } from 'props/combobox';
import { DashBaseProps, PersistenceProps, DebounceProps } from 'props/dash';
import { __ClearButtonProps } from 'props/button';
import { __BaseInputProps, ClearSectionMode } from 'props/input';
import { ScrollAreaProps } from 'props/scrollarea';
import { StylesApiProps } from 'props/styles';
import React, { useRef, useState } from 'react';
import { setPersistence, getLoadingState } from '../../../utils/dash3';
import { parseFuncProps } from '../../../utils/prop-functions';

interface Props
    extends BoxProps,
        __BaseInputProps,
        Omit<ComboboxLikeProps, 'data'>,
        StylesApiProps,
        DashBaseProps,
        DebounceProps,
        PersistenceProps {
    /** Data displayed in the dropdown */
    data?: ComboboxGenericData;
    /** Controlled component value */
    value?: string;
    /** Props passed down to the underlying `ScrollArea` component in the dropdown */
    scrollAreaProps?: ScrollAreaProps;
    /** Determines whether the clear button should be displayed in the right section when the component has value, `false` by default */
    clearable?: boolean;
    /** Props passed down to the clear button */
    clearButtonProps?: __ClearButtonProps;
    /** If set, the highlighted option is selected when the input loses focus @default `false` */
    autoSelectOnBlur?: boolean;
    /** If set, the dropdown opens when the input receives focus default `True` */
    openOnFocus?: boolean;
    /** Determines how the clear button and rightSection are rendered default 'both' */
    clearSectionMode?: ClearSectionMode;
}

/** Autocomplete user input with any list of options */
const Autocomplete = ({
    setProps,
    loading_state,
    debounce = false,
    persistence,
    persisted_props,
    persistence_type,
    n_submit = 0,
    n_blur = 0,
    data = [],
    value = '',
    comboboxProps,
    ...others
}: Props) => {
    const [autocomplete, setAutocomplete] = useState(value);
    const [options, setOptions] = useState(data);

    const debounceValue = typeof debounce === 'number' ? debounce : 0;
    const [debounced] = useDebouncedValue(autocomplete, debounceValue);

    const inputRef = useRef(null);
    const isInputFocused = () => document.activeElement === inputRef.current;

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

    const handleKeyDown = (ev) => {
        if (ev.key === 'Enter') {
            setProps({
                n_submit: n_submit + 1,
                ...(debounce === true && { value: autocomplete }),
            });
        }
    };

    const handleBlur = () => {
        setProps({
            n_blur: n_blur + 1,
            ...(debounce === true && { value: autocomplete }),
        });
    };

    useDidUpdate(() => {
        setOptions(data);
    }, [data]);

    useDidUpdate(() => {
        setProps({ data: options });
    }, [options]);

    useDidUpdate(() => {
        if (value !== debounced) {
            setAutocomplete(value);
        }
    }, [value]);

    return (
        <MantineAutocomplete
            ref={inputRef}
            data-dash-is-loading={getLoadingState(loading_state) || undefined}
            {...parseFuncProps('Autocomplete', others)}
            data={options}
            onKeyDown={handleKeyDown}
            onBlur={handleBlur}
            onChange={setAutocomplete}
            value={autocomplete}
            comboboxProps={{
                keepMountedMode: 'display-none',
                ...comboboxProps,
            }}
        />
    );
};

setPersistence(Autocomplete);

export default Autocomplete;
