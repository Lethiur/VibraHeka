import '@testing-library/jest-dom';

if (typeof window !== 'undefined' && typeof window.IntersectionObserver === 'undefined') {
    class MockIntersectionObserver implements IntersectionObserver {
        readonly root: Element | Document | null = null;
        readonly rootMargin: string = '';
        readonly thresholds: ReadonlyArray<number> = [];

        constructor(private readonly callback: IntersectionObserverCallback) {}

        observe(target: Element): void {
            this.callback(
                [
                    {
                        isIntersecting: true,
                        target,
                        intersectionRatio: 1,
                        boundingClientRect: target.getBoundingClientRect(),
                        intersectionRect: target.getBoundingClientRect(),
                        rootBounds: null,
                        time: Date.now(),
                    } as IntersectionObserverEntry,
                ],
                this,
            );
        }

        unobserve(): void {}

        disconnect(): void {}

        takeRecords(): IntersectionObserverEntry[] {
            return [];
        }
    }

    Object.defineProperty(window, 'IntersectionObserver', {
        writable: true,
        configurable: true,
        value: MockIntersectionObserver,
    });
}

jest.mock('react-ga4', () => ({
    __esModule: true,
    default: {
        initialize: jest.fn(),
        event: jest.fn(),
        send: jest.fn(),
    },
}));

