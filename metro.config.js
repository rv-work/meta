const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.resolver.extraNodeModules = {
  ...config.resolver.extraNodeModules,
  'node:crypto': require.resolve('react-native-crypto'),
  // Add other necessary polyfills like 'stream', 'buffer', etc.
  'stream': require.resolve('stream-browserify'),
  'buffer': require.resolve('buffer'),
  // ... and any others your error logs might show
};

module.exports = config;