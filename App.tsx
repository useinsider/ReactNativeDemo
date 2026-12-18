/**
 * INSIDER - Sample React Native App
 * https://useinsider.com/
 *
 * @format
 */

import React, { useEffect } from "react";
import {
  ScrollView,
  View,
  Alert,
  PermissionsAndroid,
  Platform,
  Linking,
} from "react-native";
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { colors } from './src/theme';

import Header from "./src/components/Header";
import CustomSection from "./src/components/CustomSection";
import PlaygroundConsole from "./src/components/PlaygroundConsole";

import UserAttribute from "./src/insider/UserAttribute";
import UserIdentifier from "./src/insider/UserIdentifier";
import Event from "./src/insider/Event";
import Product from "./src/insider/Product";
import Purchase from "./src/insider/Purchase";
import SmartRecommender from "./src/insider/SmartRecommender";
import SocialProof from "./src/insider/SocialProof";
import PageVisit from "./src/insider/PageVisit";
import GDPR from "./src/insider/GDPR";
import MobileAppAccess from "./src/insider/MobileAppAccess";
import MessageCenter from "./src/insider/MessageCenter";
import AppCards from "./src/insider/AppCards";
import ContentOptimizer from "./src/insider/ContentOptimizer";
import AppFrames from "./src/insider/AppFrames";
import ReinitWithPartnerName from "./src/insider/ReinitWithPartnerName";
import { INSIDER_PARTNER } from "./src/insider/config.generated";
import BlockInApps from "./src/insider/BlockInApps";
import InAppMethods from "./src/insider/InAppMethods";
import PushMethods from "./src/insider/PushMethods";
import Listeners from "./src/insider/Listeners";

import Insider from "react-native-insider";
import InsiderCallbackType from "react-native-insider/src/InsiderCallbackType";

async function requestLocationPermission() {
  try {
    if (Platform.OS != "android") return;

    const fineLocationGranted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      {
        title: "Application Camera Permission",
        message: "The application requires access to the camera.",
        buttonNeutral: "Ask Later",
        buttonNegative: "Cancel",
        buttonPositive: "OK",
      }
    );

    if (fineLocationGranted === PermissionsAndroid.RESULTS.GRANTED) {
      const bgLocationGranted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_BACKGROUND_LOCATION,
        {
          title: "Background Location Permission for App",
          message:
            "The app requires background location permission to provide you better service using your location in the background.",
          buttonNeutral: "Ask Me Later",
          buttonNegative: "Deny",
          buttonPositive: "Allow",
        }
      );

      if (bgLocationGranted === PermissionsAndroid.RESULTS.GRANTED) {
        console.log("Location permissions successfully granted");
      } else {
        console.log("Background location permission not granted");
      }
    } else {
      console.log("Location permission not granted");
    }
  } catch (err) {
    console.warn(err);
  }
}

const initInsider = async () => {
  // FIXME-INSIDER: Please change with your partner name and app group, or set INSIDER_PARTNER (see README).
  let partnerName = INSIDER_PARTNER || "your_partner_name";
  let storedPartnerName = await AsyncStorage.getItem('insider_partner_name');

  if (storedPartnerName !== null) {
    partnerName = storedPartnerName;

    console.log("[INSIDER][init]: Partner name updated from storage. New Partner Name: " + storedPartnerName);
  }

  Insider.init(
    partnerName,
    "group.com.useinsider.mobile-ios",
    (type: number, data: unknown) => {
      switch (type) {
        case InsiderCallbackType.NOTIFICATION_OPEN:
          console.log("[INSIDER][NOTIFICATION_OPEN]: ", data);
          Alert.alert("[INSIDER][NOTIFICATION_OPEN]:", JSON.stringify(data));
          break;
        case InsiderCallbackType.TEMP_STORE_CUSTOM_ACTION:
          console.log("[INSIDER][TEMP_STORE_CUSTOM_ACTION]: ", data);
          Alert.alert(
            "[INSIDER][TEMP_STORE_CUSTOM_ACTION]: ",
            JSON.stringify(data)
          );
          break;
        case InsiderCallbackType.INAPP_SEEN:
          console.log("[INSIDER][INAPP_SEEN]: ", data);
          break;
        case InsiderCallbackType.SESSION_STARTED:
          console.log("[INSIDER][SESSION_STARTED]: ", data);
          break;
      }
    }
  );

  Insider.registerWithQuietPermission(false);
  Insider.setActiveForegroundPushView();
  Insider.startTrackingGeofence();
  Insider.enableIpCollection(false);
  Insider.enableLocationCollection(false);
  Insider.enableCarrierCollection(false);
  Insider.setAllowsBackgroundLocationUpdates(true);

  console.log("[INSIDER] initialized");
};

function App() {
  const backgroundStyle = {
    backgroundColor: colors.surface,
  };

  const handleOpenURL = (event: { url: string }) => {
    const url = event.url;

    console.log("[INSIDER][handleOpenURL] triggered. URL: " + url);

    Insider.handleUniversalLink(url);
  };

  useEffect(() => {
    // Initialize Insider SDK after component mounts
    requestLocationPermission();
    initInsider();

    Linking.getInitialURL().then((initialUrl) => {
      if (initialUrl) {
        handleOpenURL({ url: initialUrl });
      }
    });

    const urlEventListener = Linking.addEventListener('url', handleOpenURL);

    return () => {
      urlEventListener.remove();
    };
  }, []);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={[backgroundStyle, { flex: 1 }]}>
        <Header />
        <PlaygroundConsole />
        <ScrollView
          contentInsetAdjustmentBehavior="automatic"
          style={backgroundStyle}
        >
          <View style={{ backgroundColor: colors.surface }}>
            <CustomSection title="Reinit With Partner Name">
              <ReinitWithPartnerName />
            </CustomSection>

            <CustomSection title="User Attributes">
              <UserAttribute />
            </CustomSection>

            <CustomSection title="User Identifiers">
              <UserIdentifier />
            </CustomSection>

            <CustomSection title="Event">
              <Event />
            </CustomSection>

            <CustomSection title="Product">
              <Product />
            </CustomSection>

            <CustomSection title="Purchase">
              <Purchase />
            </CustomSection>

            <CustomSection title="Smart Recommender">
              <SmartRecommender />
            </CustomSection>

            <CustomSection title="Social Proof">
              <SocialProof />
            </CustomSection>

            <CustomSection title="Page Visit Methods">
              <PageVisit />
            </CustomSection>

            <CustomSection title="GDPR">
              <GDPR />
            </CustomSection>

            <CustomSection title="Mobile App Access">
              <MobileAppAccess />
            </CustomSection>

            <CustomSection title="Message Center">
              <MessageCenter />
            </CustomSection>

            <CustomSection title="App Cards">
              <AppCards />
            </CustomSection>

            <CustomSection title="Content Optimizer">
              <ContentOptimizer />
            </CustomSection>

            <CustomSection title="App Frames">
              <AppFrames />
            </CustomSection>

            <CustomSection title="Block In App">
                <BlockInApps />
            </CustomSection>

            <CustomSection title="In-App">
              <InAppMethods />
            </CustomSection>

            <CustomSection title="Push">
              <PushMethods />
            </CustomSection>

            <CustomSection title="Listeners">
              <Listeners />
            </CustomSection>
          </View>
        </ScrollView>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

export default App;
