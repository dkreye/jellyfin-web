import type { BaseItemDto } from '@jellyfin/sdk/lib/generated-client/models/base-item-dto';

/**
 * Finds the part of a video that holds a position.
 * @param parts The video followed by its additional parts. The runtime of the video is that of all of them.
 * @param positionTicks The position in the whole video.
 * @param mediaSourceId The played version of the video.
 * @returns The index of the part and the position in it.
 */
export function getPartAt(parts: BaseItemDto[], positionTicks: number, mediaSourceId?: string | null) {
    const [ video, ...additionalParts ] = parts;
    const sources = video.MediaSources ?? [];
    const source = sources.find(i => i.Id === mediaSourceId) ?? sources[0];
    const runTimes = [
        source?.RunTimeTicks ?? (video.RunTimeTicks ?? 0) - additionalParts.reduce((sum, i) => sum + (i.RunTimeTicks ?? 0), 0),
        ...additionalParts.map(i => i.RunTimeTicks ?? 0)
    ];

    let index = 0;
    let position = positionTicks;
    while (index < parts.length - 1 && position >= runTimes[index]) {
        position -= runTimes[index];
        index++;
    }

    return { index, positionTicks: position };
}
