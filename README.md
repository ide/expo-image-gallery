# An expo-image demo

This is a sample app that demonstrates the [`expo-image`](https://docs.expo.dev/versions/latest/sdk/image/) component alongside `expo-router` native tabs on Expo SDK 59 beta.

The app displays standard JPEG, PNG, SVG, WebP, HEIC, and AVIF images as well as HDR AVIF, HEIC, PNG, and JPEG images using `preferHighDynamicRange`. `expo-image` can also display formats like GIF, ICO, and Animated PNG.

<img src="example.jpg" width="600" height="360">

## Running this app

Clone this repository and install dependencies with Yarn (`yarn install`). Then run:

- `yarn ios` to build and launch on iOS
- `yarn android` to build and launch on Android
- `yarn web` to start the web development server
- `yarn start` to start the Expo development server

Run `yarn typecheck` and `yarn lint` to check TypeScript types and ESLint rules. To inspect the Metro bundle with Expo Atlas, prefix `yarn start` or `npx expo export` with `EXPO_ATLAS=true`.

Requires Node 24+, Yarn v1, and Xcode or Android Studio for native builds.
