import React, { FC, useCallback } from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import { LibraryViewSettings } from 'types/library';

const resolutionOptions = [ 480, 576, 720, 1080, 2160 ];

interface FiltersResolutionsProps {
    libraryViewSettings: LibraryViewSettings;
    setLibraryViewSettings: React.Dispatch<React.SetStateAction<LibraryViewSettings>>;
}

/** Filters items by their resolution, each one reaches up to the next. */
const FiltersResolutions: FC<FiltersResolutionsProps> = ({
    libraryViewSettings,
    setLibraryViewSettings
}) => {
    const onResolutionChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = Number(event.target.value);

            setLibraryViewSettings((prevState) => {
                const resolutions = prevState.Filters?.Resolutions ?? [];
                const updatedResolutions = resolutions.includes(value) ?
                    resolutions.filter((resolution) => resolution !== value) :
                    [...resolutions, value];

                return {
                    ...prevState,
                    StartIndex: 0,
                    Filters: {
                        ...prevState.Filters,
                        Resolutions: updatedResolutions.length ? updatedResolutions : undefined
                    }
                };
            });
        },
        [setLibraryViewSettings]
    );

    return (
        <FormGroup>
            {resolutionOptions
                .map((resolution) => (
                    <FormControlLabel
                        key={resolution}
                        control={
                            <Checkbox
                                checked={
                                    !!libraryViewSettings?.Filters?.Resolutions?.includes(resolution)
                                }
                                onChange={onResolutionChange}
                                value={resolution}
                            />
                        }
                        label={resolution}
                    />
                ))}
        </FormGroup>
    );
};

export default FiltersResolutions;
