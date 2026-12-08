#import "SceneDelegate.h"

#import "AppDelegate.h"

#import <React/RCTLinkingManager.h>
#import <InsiderMobile/Insider.h>

@implementation SceneDelegate

- (void)scene:(UIScene *)scene
    willConnectToSession:(UISceneSession *)session
                 options:(UISceneConnectionOptions *)connectionOptions
{
  if (![scene isKindOfClass:[UIWindowScene class]]) {
    return;
  }

  AppDelegate *appDelegate = (AppDelegate *)UIApplication.sharedApplication.delegate;
  self.window = [[UIWindow alloc] initWithWindowScene:(UIWindowScene *)scene];
  appDelegate.window = self.window;
  [appDelegate.reactNativeFactory startReactNativeWithModuleName:appDelegate.moduleName
                                                        inWindow:self.window
                                               initialProperties:appDelegate.initialProps
                                               connectionOptions:connectionOptions];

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
