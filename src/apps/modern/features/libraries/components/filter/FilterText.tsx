import React, { FC, useCallback, useState } from 'react';
import TextField from '@mui/material/TextField';
import { useDebounceCallback } from 'usehooks-ts';

import globalize from 'lib/globalize';
import type { LibraryViewSettings, TextFilters } from 'types/library';

const TYPING_DELAY = 500;

interface FilterTextProps {
    /** The filter the text belongs to. */
    name: keyof TextFilters;
    label: string;
    libraryViewSettings: LibraryViewSettings;
    setLibraryViewSettings: React.Dispatch<React.SetStateAction<LibraryViewSettings>>;
}

/** Filters items by a part of a name. */
const FilterText: FC<FilterTextProps> = ({
    name,
    label,
    libraryViewSettings,
    setLibraryViewSettings
}) => {
    const [ text, setText ] = useState(libraryViewSettings?.Filters?.[name] ?? '');

    const applyText = useDebounceCallback((value: string) => {
        setLibraryViewSettings((prevState) => ({
            ...prevState,
            StartIndex: 0,
            Filters: {
                ...prevState.Filters,
                [name]: value.trim() || undefined
            }
        }));
    }, TYPING_DELAY);

    const onChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            setText(event.target.value);
            applyText(event.target.value);
        },
        [applyText]
    );

    return (
        <TextField
            fullWidth
            size='small'
            type='search'
            autoComplete='off'
            label={globalize.translate(label)}
            value={text}
            onChange={onChange}
            sx={{ marginTop: 1 }}
        />
    );
};

export default FilterText;
