module.exports = {
  project: {
    ios: {},
    android: {},
  },
  project: {
    ios: {},
    android: {},
  },
  dependency: {
    platforms: {
      ios: null,
      android: null,
    },
  },
  commands: [
    {
      name: 'clean',
      description: 'Clean native build files',
      func: (argv) => {
        console.log('Run: rm -rf node_modules && npm install');
      },
    },
  ],
  project: {
    ios: {},
    android: {},
  },
};
