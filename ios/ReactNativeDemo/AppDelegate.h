#import <RCTAppDelegate.h>
#import <UIKit/UIKit.h>
#import <UserNotifications/UserNotifications.h>

@interface AppDelegate : RCTAppDelegate <UNUserNotificationCenterDelegate>

@property (nonatomic, strong, readonly) UIViewController *reactRootViewController;

- (UIViewController *)startReactNativeWithLaunchOptions:(NSDictionary *)launchOptions;

@end
