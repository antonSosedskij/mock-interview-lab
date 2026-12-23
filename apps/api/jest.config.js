/**
 * For a detailed explanation regarding each configuration property, visit:
 * https://jestjs.io/docs/configuration
 */

const config  = {
  clearMocks: true,
  coverageProvider: "v8",
  transform: {
  "^.+\\.ts$": [
    "@swc/jest",
    {
      jsc: {
        parser: {
          syntax: "typescript",
          decorators: true,
        },
        transform: {
          legacyDecorator: true,
          decoratorMetadata: true,
        },
        target: "es2022",
      },
      module: {
        type: "commonjs",
      },
    },
  ],
},
};

export default config;
