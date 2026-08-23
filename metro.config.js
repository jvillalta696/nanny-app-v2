const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

config.transformer.transformIgnorePatterns = [
  'node_modules/(?!(react-native|@react-native|@react-native-community|expo|@expo|@unimodules|unimodules|@react-navigation|react-native-screens|react-native-safe-area-context)/)',
];

module.exports = config;
