import '@testing-library/jest-dom';

jest.mock('react-ga4', () => ({
    __esModule: true,
    default: {
        initialize: jest.fn(),
        event: jest.fn(),
        send: jest.fn(),
    },
}));

