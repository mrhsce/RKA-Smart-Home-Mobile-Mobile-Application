import NetInfo from '@react-native-community/netinfo';
import React from 'react';
import messages from './constants/messages';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { FCM_TOKEN } from './constants/constants';
import { LayoutAnimation, Platform } from 'react-native';
// import firebase from 'react-native-firebase';

export let locale = 'fa';
export let showToast = null;

export function setShowToast(func) {
  showToast = func;
}

export function setLocale(locale) {
  locale = locale;
}

const propertyPlatform =
  Platform.OS === 'ios' ? LayoutAnimation.Properties.opacity : LayoutAnimation.Properties.scaleXY;
const customLayoutLinear = {
  duration: 100,
  create: { type: LayoutAnimation.Types.linear, property: propertyPlatform },
  update: { type: LayoutAnimation.Types.linear, property: propertyPlatform },
  delete: { type: LayoutAnimation.Types.linear, property: propertyPlatform },
};

export var onScrollFab = (event, prevOffset) => {
  const currentOffset = event.nativeEvent.contentOffset.y;
  const direction = currentOffset > 0 && currentOffset > prevOffset ? 'down' : 'up';
  let isFabVisible = direction === 'up';

  if (Platform.OS === 'ios') {
    const maxOffsetY =
      event.nativeEvent.contentSize.height - event.nativeEvent.layoutMeasurement.height;
    const targetIosOffsetY = maxOffsetY - maxOffsetY / 4;
    // If the user is scrolling down (and the action-button is still visible) hide it
    isFabVisible = direction === 'up' && currentOffset < targetIosOffsetY;
  }

  return { currentOffset, isFabVisible, customLayoutLinear };
};

export async function isNetworkAvailable() {
  const response = await NetInfo.fetch();
  return response.isConnected && response.isInternetReachable;
}

export function resolveMessage(id) {
  let message = null;
  if (messages[locale].hasOwnProperty(id)) {
    message = messages[locale][id];
  }
  return message;
}

export function logger(logMessage, consoleValue = '') {
  // firebase.crashlytics().setUserId(userStore.userID ? userStore.userID : '0');
  // firebase.crashlytics().setUserName(persistStore.name ? persistStore.name : 'NoUser');
  // firebase.crashlytics().log('Log: ' + logMessage + consoleValue);
  // firebase.crashlytics().recordError(new Error(logMessage + consoleValue));
  // console.warn(logMessage, consoleValue);
}

export async function storeFcmToken(fcmToken, showToast) {
  const token = await AsyncStorage.getItem(FCM_TOKEN);
  if (!token) {
    //TODO setup fcm sync with server
    // await profile
    //     .setFcmToken(true, fcmToken)
    //     .then(async (result) => {
    //       await AsyncStorage.setItem(FCM_TOKEN, fcmToken);
    //     })
    //     .catch((e) => {
    //       showToast('warning', 'خطا در ‌ذخیره توکن fcm', 'برای شما اعلانی نخواهد آمد');
    //     });
  }
}

export async function clearFcmToken(showToast, token) {
  await profile
    .setFcmToken(false, token)
    .then((result) => {})
    .catch((e) => {
      showToast('warning', 'خطا در پاک کردن توکن fcm', 'برای شما کماکان اعلان ارسال می‌شود');
    })
    .finally(async () => {
      await AsyncStorage.removeItem(FCM_TOKEN);
    });
}

export async function getFcmToken(showToast) {
  firebase
    .messaging()
    .getToken()
    .then((fcmToken) => {
      if (fcmToken) {
        storeFcmToken(fcmToken, showToast);
      } else {
        showToast('warning', 'خطا در دریافت توکن fcm', 'برای شما اعلانی نخواهد آمد');
      }
    });
}
