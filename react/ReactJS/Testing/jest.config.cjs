module.exports = {
    preset: 'ts-jest',
    testEnvironment: 'jsdom',
    pathsToModuleNameMapper: {
        "\\.{jpg,jpeg,png,gif,svg}$": "<rootDir>/mocks/fileMock.js",
        "\\.(css|less|scss)$": "<rootDir>/mocks/styleMock.js",
    }
}