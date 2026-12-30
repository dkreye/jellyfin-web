import { describe, expect, it, vi } from 'vitest';

import { getErrorMessage } from './errorMessage';

vi.mock('lib/globalize', () => ({ default: { translate: (key: string) => key } }));

describe('getErrorMessage', () => {
    it('returns the reason of a conflict, as JSON or plain text', async () => {
        expect(await getErrorMessage(new Response('"Titel \\u0022A\\u0022 ist gesperrt"', { status: 409 }))).toBe('Titel "A" ist gesperrt');
        expect(await getErrorMessage(new Response('gesperrt', { status: 409 }))).toBe('gesperrt');
    });

    it('returns a general text otherwise', async () => {
        expect(await getErrorMessage(new Response('Stack', { status: 500 }))).toBe('ErrorDefault');
        expect(await getErrorMessage(new Response('', { status: 409 }))).toBe('ErrorDefault');
        expect(await getErrorMessage(undefined)).toBe('ErrorDefault');
    });
});
