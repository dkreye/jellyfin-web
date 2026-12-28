import React, { FC, useCallback } from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import globalize from 'lib/globalize';
import { LibraryViewSettings } from 'types/library';

interface FiltersDuplicatesProps {
    libraryViewSettings: LibraryViewSettings;
    setLibraryViewSettings: React.Dispatch<React.SetStateAction<LibraryViewSettings>>;
}

/** Filters items by whether they have several versions. */
const FiltersDuplicates: FC<FiltersDuplicatesProps> = ({
    libraryViewSettings,
    setLibraryViewSettings
}) => {
    const onChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const isChecked = event.target.checked;

            setLibraryViewSettings((prevState) => ({
                ...prevState,
                StartIndex: 0,
                Filters: {
                    ...prevState.Filters,
                    HasMultipleVersions: isChecked || undefined
                }
            }));
        },
        [setLibraryViewSettings]
    );

    return (
        <FormGroup>
            <FormControlLabel
                control={
                    <Checkbox
                        checked={!!libraryViewSettings?.Filters?.HasMultipleVersions}
                        onChange={onChange}
                    />
                }
                label={globalize.translate('Duplicates')}
            />
        </FormGroup>
    );
};

export default FiltersDuplicates;
