import type { Config } from 'jest';

const config: Config = {
    preset: 'ts-jest',
    testEnvironment: 'jest-environment-jsdom',
    setupFilesAfterEnv: ['<rootDir>/tests/setup.ts'],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1',
        '^@core/(.*)$': '<rootDir>/src/Core/$1',
        '^@assets/(.*)$': '<rootDir>/src/Assets/$1',
        '^@auth/(.*)$': '<rootDir>/src/Modules/Features/Auth/$1',
        '^@therapist/(.*)$': '<rootDir>/src/Modules/Features/Therapist/$1',
        '^@landing/(.*)$': '<rootDir>/src/Modules/Features/Landing/$1',
        '^@recordings/(.*)$': '<rootDir>/src/Modules/Features/Recordings/$1',
        '^@catalog/(.*)$': '<rootDir>/src/Modules/Features/Catalog/$1',
        '^@dashboard/(.*)$': '<rootDir>/src/Modules/Features/Dashboard/$1',
        '^@emails/(.*)$': '<rootDir>/src/Modules/Features/Emails/$1',
        '^@events/(.*)$': '<rootDir>/src/Modules/Features/Events/$1',
        '^@users/(.*)$': '<rootDir>/src/Modules/Features/User/$1',
        '^@freeclasses/(.*)$': '<rootDir>/src/Modules/Features/FreeClasses/$1',
        '^@legal/(.*)$': '<rootDir>/src/Modules/Features/Legal/$1',
        '^@activities/(.*)$': '<rootDir>/src/Modules/Features/Activities/$1',
        '^@subscriptionLanding/(.*)$': '<rootDir>/src/Modules/Features/SubscriptionLanding/$1',
        '^@subscriptionPlans/(.*)$': '<rootDir>/src/Modules/Features/SubscriptionPlans/$1',
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        '\\.(jpg|jpeg|png|gif|eot|otf|webp|svg|ttf|woff|woff2|mp4|webm|wav|mp3|m4a|aac|oga)$': '<rootDir>/tests/Mocks/fileMock.ts',
    },
    transform: {
        '^.+\\.tsx?$': ['ts-jest', {
            tsconfig: 'tsconfig.app.json',
        }],
    },
    testMatch: ['<rootDir>/tests/**/*.test.ts', '<rootDir>/tests/**/*.test.tsx'],
    moduleFileExtensions: ['ts', 'tsx', 'js', 'jsx', 'json', 'node'],
};

export default config;
