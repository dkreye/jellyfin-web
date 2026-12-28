import React, { FC, useCallback } from 'react';
import FormGroup from '@mui/material/FormGroup';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox from '@mui/material/Checkbox';

import { DynamicRange, LibraryViewSettings } from 'types/library';

const dynamicRangeOptions = [
    { label: 'SDR', value: DynamicRange.SDR },
    { label: 'HDR10', value: DynamicRange.HDR10 },
    { label: 'HDR10+', value: DynamicRange.HDR10Plus },
    { label: 'HLG', value: DynamicRange.HLG },
    { label: 'Dolby Vision', value: DynamicRange.DolbyVision }
];

interface FiltersDynamicRangesProps {
    libraryViewSettings: LibraryViewSettings;
    setLibraryViewSettings: React.Dispatch<React.SetStateAction<LibraryViewSettings>>;
}

/** Filters items by SDR and the kinds of HDR. */
const FiltersDynamicRanges: FC<FiltersDynamicRangesProps> = ({
    libraryViewSettings,
    setLibraryViewSettings
}) => {
    const onDynamicRangeChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            const value = event.target.value as DynamicRange;

            setLibraryViewSettings((prevState) => {
                const ranges = prevState.Filters?.DynamicRanges ?? [];
                const updatedRanges = ranges.includes(value) ?
                    ranges.filter((range) => range !== value) :
                    [...ranges, value];

                return {
                    ...prevState,
                    StartIndex: 0,
                    Filters: {
                        ...prevState.Filters,
                        DynamicRanges: updatedRanges.length ? updatedRanges : undefined
                    }
                };
            });
        },
        [setLibraryViewSettings]
    );

    return (
        <FormGroup>
            {dynamicRangeOptions
                .map((filter) => (
                    <FormControlLabel
                        key={filter.value}
                        control={
                            <Checkbox
                                checked={
                                    !!libraryViewSettings?.Filters?.DynamicRanges?.includes(filter.value)
                                }
                                onChange={onDynamicRangeChange}
                                value={filter.value}
                            />
                        }
                        label={filter.label}
                    />
                ))}
        </FormGroup>
    );
};

export default FiltersDynamicRanges;
