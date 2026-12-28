import React, { FC, useCallback } from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import globalize from 'lib/globalize';
import type { LibraryViewSettings, PresenceFilters } from 'types/library';

interface FilterPresenceProps {
    /** The filter the choice belongs to. */
    name: keyof PresenceFilters;
    labelWith: string;
    labelWithout: string;
    libraryViewSettings: LibraryViewSettings;
    setLibraryViewSettings: React.Dispatch<React.SetStateAction<LibraryViewSettings>>;
}

/** Filters items by whether they have something, for example a studio. */
const FilterPresence: FC<FilterPresenceProps> = ({
    name,
    labelWith,
    labelWithout,
    libraryViewSettings,
    setLibraryViewSettings
}) => {
    const onChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = event.target.value === 'true';

            setLibraryViewSettings((prevState) => ({
                ...prevState,
                StartIndex: 0,
                Filters: {
                    ...prevState.Filters,
                    [name]: prevState.Filters?.[name] === value ? undefined : value
                }
            }));
        },
        [name, setLibraryViewSettings]
    );

    return (
        <FormGroup>
            {[ true, false ].map((value) => (
                <FormControlLabel
                    key={String(value)}
                    control={
                        <Checkbox
                            checked={libraryViewSettings?.Filters?.[name] === value}
                            onChange={onChange}
                            value={String(value)}
                        />
                    }
                    label={globalize.translate(value ? labelWith : labelWithout)}
                />
            ))}
        </FormGroup>
    );
};

export default FilterPresence;
