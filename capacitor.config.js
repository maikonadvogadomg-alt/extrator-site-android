/** @type {import('@capacitor/cli').CapacitorConfig} */
const config = {
  appId: 'com.github.extratorsite',
  appName: 'extrator-site',
  webDir: 'dist',
  server: { androidScheme: 'https', cleartext: false },
  android: { buildOptions: { releaseType: 'APK' } },
  plugins: { SplashScreen: { launchShowDuration: 0 } },
};
module.exports = config;
