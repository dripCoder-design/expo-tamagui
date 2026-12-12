# Expo + Tamagui Starter

A minimal, mobile-first starter for building cross-platform apps with Expo, Expo Router, React Native, and Tamagui.

## Get started

```bash
npm install
npm start
```

Then open the app with Expo Go, an Android emulator, an iOS simulator, or the web.

## Start a project from this template

On GitHub, choose **Use this template** and create a repository for your new app. Clone that repository, install dependencies, and start the Expo development server using the commands above.

To use Git directly instead, clone this repository and set your new repository as `origin`:

```bash
git clone https://github.com/dripCoder-design/expo-tamagui.git my-app
cd my-app
git remote rename origin upstream
git remote add origin https://github.com/YOUR-USERNAME/my-app.git
npm install
npm start
```

## Project structure

- `src/app/` contains file-based routes managed by Expo Router.
- `src/app/index.tsx` is the starter screen.
- `tamagui.config.ts` configures Tamagui.
- `tamagui.generated.css` provides the generated web styles imported by the root layout.

After creating a project, update the app name, slug, and URL scheme in `app.json` to match your app.

## Learn more

- [Expo documentation](https://docs.expo.dev/)
- [Expo Router documentation](https://docs.expo.dev/router/introduction/)
- [Tamagui documentation](https://tamagui.dev/docs/intro/introduction)
