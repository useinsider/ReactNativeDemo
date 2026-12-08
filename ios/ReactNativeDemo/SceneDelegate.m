#import "SceneDelegate.h"

#import "AppDelegate.h"

#import <React/RCTLinkingManager.h>
#import <InsiderMobile/Insider.h>

static NSDictionary *LaunchOptionsFromConnectionOptions(UISceneConnectionOptions *connectionOptions)
{
  NSMutableDictionary *launchOptions = [NSMutableDictionary dictionary];
  NSURL *url = connectionOptions.URLContexts.anyObject.URL;
  if (url) {
    launchOptions[UIApplicationLaunchOptionsURLKey] = url;
  }
  NSUserActivity *userActivity = connectionOptions.userActivities.anyObject;
  if (userActivity) {
    launchOptions[UIApplicationLaunchOptionsUserActivityDictionaryKey] = @{
      UIApplicationLaunchOptionsUserActivityTypeKey : userActivity.activityType,
      @"UIApplicationLaunchOptionsUserActivityKey" : userActivity,
    };
  }
  return launchOptions;
}

@implementation SceneDelegate

- (void)scene:(UIScene *)scene
    willConnectToSession:(UISceneSession *)session
                 options:(UISceneConnectionOptions *)connectionOptions
{
  if (![scene isKindOfClass:[UIWindowScene class]]) {
    return;
  }

  AppDelegate *appDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;
  BOOL reactNativeRunning = appDelegate.reactRootViewController != nil;
  self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
  appDelegate.window = self.window;
  self.window.rootViewController =
      [appDelegate startReactNativeWithLaunchOptions:LaunchOptionsFromConnectionOptions(connectionOptions)];
  [self.window makeKeyAndVisible];

  if (reactNativeRunning) {
    // Started by a background launch or an earlier scene: getInitialURL cannot see this link, so send it as an event.
    [RCTLinkingManager scene:scene openURLContexts:connectionOptions.URLContexts];
    NSUserActivity *launchActivity = connectionOptions.userActivities.anyObject;
    if (launchActivity) {
      [RCTLinkingManager scene:scene continueUserActivity:launchActivity];
    }
  }

  // The SDK swizzles the scene's openURLContexts/continueUserActivity, but not a launch link.
  NSURL *url = connectionOptions.URLContexts.anyObject.URL;
  if ([url.scheme containsString:@"insider"]) {
    [Insider handleUrl:url];
  }
  NSUserActivity *userActivity = connectionOptions.userActivities.anyObject;
  if (userActivity) {
    [Insider handleUniversalLink:userActivity];
  }
}

- (void)scene:(UIScene *)scene openURLContexts:(NSSet<UIOpenURLContext *> *)URLContexts
{
  [RCTLinkingManager scene:scene openURLContexts:URLContexts];
}

- (void)scene:(UIScene *)scene continueUserActivity:(NSUserActivity *)userActivity
{
  [RCTLinkingManager scene:scene continueUserActivity:userActivity];
}

@end
