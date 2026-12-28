import React, { FC, useCallback } from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import globalize from 'lib/globalize';
import { LibraryViewSettings, MatchFilter } from 'types/library';

const matchedOptions = [
    { label: 'Matched', value: MatchFilter.Matched },
    { label: 'NotMatched', value: MatchFilter.NotMatched }
];

interface FiltersMatchedProps {
    libraryViewSettings: LibraryViewSettings;
    setLibraryViewSettings: React.Dispatch<React.SetStateAction<LibraryViewSettings>>;
}

/** Filters items by whether they have an id of any online database. */
const FiltersMatched: FC<FiltersMatchedProps> = ({
    libraryViewSettings,
    setLibraryViewSettings
}) => {
    const onChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = event.target.value as MatchFilter;

            setLibraryViewSettings((prevState) => ({
                ...prevState,
                StartIndex: 0,
                Filters: {
                    ...prevState.Filters,
                    Match: prevState.Filters?.Match === value ? undefined : value
                }
            }));
        },
        [setLibraryViewSettings]
    );

    return (
        <FormGroup>
            {matchedOptions.map((filter) => (
                <FormControlLabel
                    key={filter.value}
                    control={
                        <Checkbox
                            checked={libraryViewSettings?.Filters?.Match === filter.value}
                            onChange={onChange}
                            value={filter.value}
                        />
                    }
                    label={globalize.translate(filter.label)}
                />
            ))}
        </FormGroup>
    );
};

export default FiltersMatched;
