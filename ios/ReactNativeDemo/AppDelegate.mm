#import "AppDelegate.h"

#import <React/RCTBundleURLProvider.h>
#import <ReactAppDependencyProvider/RCTAppDependencyProvider.h>

@implementation AppDelegate

- (BOOL)application:(UIApplication *)application didFinishLaunchingWithOptions:(NSDictionary *)launchOptions
{
  UNUserNotificationCenter.currentNotificationCenter.delegate = self;
  self.moduleName = @"ReactNativeDemo";
  // https://reactnative.dev/blog/2025/01/21/version-0.77#rctappdependencyprovider
  self.dependencyProvider = [RCTAppDependencyProvider new];
  self.initialProps = @{};
  self.automaticallyLoadReactNativeWindow = NO;
  BOOL launched = [super application:application didFinishLaunchingWithOptions:launchOptions];
  // A background launch connects no scene, so React Native (and the SDK init in JS) starts here.
  if (launchOptions[UIApplicationLaunchOptionsLocationKey] || launchOptions[UIApplicationLaunchOptionsRemoteNotificationKey]) {
    [self startReactNativeWithLaunchOptions:launchOptions];
  }
  return launched;
}

- (UIViewController *)startReactNativeWithLaunchOptions:(NSDictionary *)launchOptions
{
  if (!_reactRootViewController) {
    UIView *rootView = [self.rootViewFactory viewWithModuleName:self.moduleName
                                              initialProperties:self.initialProps
                                                  launchOptions:launchOptions];
    _reactRootViewController = [self createRootViewController];
    [self setRootView:rootView toRootViewController:_reactRootViewController];
  }
  return _reactRootViewController;
}

- (NSURL *)sourceURLForBridge:(RCTBridge *)bridge
{
  return [self bundleURL];
}

- (NSURL *)bundleURL
{
#if DEBUG
  return [[RCTBundleURLProvider sharedSettings] jsBundleURLForBundleRoot:@"index"];
#else
  return [[NSBundle mainBundle] URLForResource:@"main" withExtension:@"jsbundle"];
#endif
}

/// This method controls whether the `concurrentRoot`feature of React18 is turned on or off.
///
/// @see: https://reactjs.org/blog/2022/03/29/react-v18.html
/// @note: This requires to be rendering on Fabric (i.e. on the New Architecture).
/// @return: `true` if the `concurrentRoot` feature is enabled. Otherwise, it returns `false`.
- (BOOL)concurrentRootEnabled
{
  return true;
}

@end
