import { describe, expect, it } from 'vitest';

import { getPartAt } from './parts';

describe('getPartAt', () => {
    const parts = [
        { Id: 'a', RunTimeTicks: 60, MediaSources: [{ Id: 'a', RunTimeTicks: 10 }, { Id: 'b', RunTimeTicks: 15 }] },
        { Id: 'pt2', RunTimeTicks: 20 },
        { Id: 'pt3', RunTimeTicks: 30 }
    ];

    it('should find the part that holds the position', () => {
        expect(getPartAt(parts, 9)).toEqual({ index: 0, positionTicks: 9 });
        expect(getPartAt(parts, 10)).toEqual({ index: 1, positionTicks: 0 });
        expect(getPartAt(parts, 35)).toEqual({ index: 2, positionTicks: 5 });
    });

    it('should use the runtime of the played version', () => {
        expect(getPartAt(parts, 12, 'b')).toEqual({ index: 0, positionTicks: 12 });
        expect(getPartAt(parts, 17, 'b')).toEqual({ index: 1, positionTicks: 2 });
    });

    it('should work without media sources', () => {
        expect(getPartAt([{ RunTimeTicks: 60 }, ...parts.slice(1)], 12)).toEqual({ index: 1, positionTicks: 2 });
    });

    it('should stay in the last part', () => {
        expect(getPartAt(parts, 70)).toEqual({ index: 2, positionTicks: 40 });
    });
});
