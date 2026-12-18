# ReactNativeDemo

<p align="center">
  <img src="assets/insider-logo-read-me.jpg">
  
  <table align="center">
    <tr>
      <td><a href="https://useinsider.com/"> Insider </a></td>
      <td><a href="https://www.npmjs.com/package/react-native-insider/"> NPM JS react-native-insider </a></td>
      <td><a href="https://academy.useinsider.com/docs/react-native-integration"> InsiderAcademy </a></td>
    </tr>
  </table>
</p>  

## Description

This Demo contains simple methods that you can use with the Insider SDK.

## Preview

<table align="center">
  <tbody>
    <tr>
      <td><img src="assets/android-preview.gif" width="250"></td>
    </tr>
  </tbody>
</table>


## Installation

Use Node.js 22.13+, 24.3+ or 26+ (required by React Native 0.88), then install all npm packages by running the `npm install` command in the home directory.

Replace partner name and app group value in `App.tsx` with your info.

Optionally, set the partner once with the `INSIDER_PARTNER` environment variable instead of editing the partner name in the steps below: `INSIDER_PARTNER=<partner> npm install` (or `npm run insider:config`) saves it to three gitignored files, `src/insider/config.generated.ts`, `android/insider.properties` and `ios/Insider.generated.xcconfig`, which the app, Gradle and Xcode read. A saved partner wins over the one written in `App.tsx`, `android/app/build.gradle` and `Info.plist`; later runs without the variable keep it. Rebuild the native app after changing it. To go back to the partner written in the files, remove the saved one with `rm src/insider/config.generated.ts && npm run insider:config`.

Note: Can easily find the warnings added as comments by searching the `FIXME-INSIDER` key in the project and you can quickly make the necessary arrangements for the project.

### Android

1. Add `google-services.json` and `agconnect-services.json` to `android/app` folder.
2. Add your keystore file to `android/app` folder and replace `signingConfigs` attributes in `android/app/build.gradle` file with your info.
3. Replace manifestPlaceholders -> partner value with your partner name in `android/app/build.gradle` file. (This step is important to add test device with QR or Email in the panel.)
4. And run project with `npm run android` command.

### iOS

1. Go to the iOS folder with terminal and run the `pod install` command. The Insider iOS SDK comes from the [Insider-iOS-SDK](https://github.com/useinsider/Insider-iOS-SDK) Swift package: `pod install` links it into the app and both notification extensions, so the extensions need no pods in the `Podfile`.
2. Open XCode and check the app group and bundle identifier for all targets.
3. Replace `insider` URL type in main target Info -> URL Types with your partner name. Its default value is `insider$(INSIDER_PARTNER:default=your_partner_name)`: replace only `your_partner_name`, so a partner saved with `INSIDER_PARTNER` still reaches the iOS URL scheme. (This step is important to add test device with QR or Email in the panel.)
4. Change the app group value in `InsiderNotificationService/NotificationService.swift` and `InsiderNotificationContent/NotificationViewController.swift` files.
5. And run project with XCode. 


## New Architecture

This demo runs on the New Architecture — Fabric and bridgeless — and `react-native-insider`
works under it with no extra setup. There are no migration steps to follow: the SDK exports no
native UI components, so Fabric is not involved, and it registers as a legacy native module that
React Native bridges through its interop layer.

A few things worth knowing:

- **No API changes.** Every method available before the migration still exists and behaves the
  same. Nothing was removed between 7.x and 8.x.
- **Hermes and Fabric are not configured here.** On React Native 0.82+ `use_react_native!`
  enables both regardless of what the Podfile asks for, so passing `:hermes_enabled` or
  `:fabric_enabled` has no effect. This project leaves them out rather than setting values that
  are silently ignored.
- **Android** enables the New Architecture through `newArchEnabled=true` in
  `android/gradle.properties`, which is the default for new projects.

If you hit something that behaves differently with the New Architecture enabled, please open an
issue with your React Native version and a log excerpt.


## About Universal Links

### Android

1. Replace URL in AndroidManifest.xml file with your domain.

Note: 
If you are not directed to the application when you click on the URL or scan it with QR, you may not have done the verify step for the URL you set. 
To solve this problem, open the "Supported web addresses" settings from the "Set as default" settings in the application settings and enable the URL you set.

Ref: https://developer.android.com/training/app-links/verify-android-applinks

### iOS

1. Release app link in Associated Domain with your domain for main target.

If you are not directed to the application when you click on the URL or scan it with QR, you may not have done the verify step for the URL you set.
To solve this problem, you can add a verification file to the root directory of your domain.

Ref: https://developer.apple.com/documentation/xcode/supporting-associated-domains

## Troubleshooting

### Missing node version
You will see the following error upon building the project:
> [Warning] You need to configure your node path in the `".xcode.env" file` environment.  You can set it up quickly by running:  `echo export NODE_BINARY=$(command -v node) > .xcode.env`  in the ios folder. This is needed by React Native to work correctly.  
> We fallback to the DEPRECATED behavior of finding `node`. This will be REMOVED in a future version.  You can read more about this here: https://reactnative.dev/docs/environment-setup#optional-configuring-your-environment 
> /Users/youruser/Library/Developer/Xcode/DerivedData/ReactNativeDemo-armazsjamjdnozdegphlbkfgioxp/Build/Intermediates.noindex/Pods.build/Debug-iphonesimulator/hermes-engine.build/Script-46EB2E00022190.sh: line 9: : command not found
Command PhaseScriptExecution failed with a nonzero exit code

In order to circumvent this, you need to export your node version into `.xcode.env` (and `.xcode.env.local` just in case) file.

```bash
echo export NODE_BINARY=$(command -v node) > ios/.xcode.env
echo export NODE_BINARY=$(command -v node) > ios/.xcode.env.local
```