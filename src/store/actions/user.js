import * as actionTypes from '../types';
import wrapper from './wrapper';
import { auth } from '../services/auth';
import { failed } from './actionBase';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { setAuthHeader } from '../services/axios';
import { clearFcmToken, getFcmToken } from '../../utils';
import { FCM_TOKEN } from '../../constants/constants';
import * as actionBase from './actionBase';
import { user } from '../services';
import { authVerify, hideLoading, showLoading } from './auth';

export const showLoadingUserInfo = () => {
  return {
    type: actionTypes.START_LOADING_USER_INFO,
  };
};
export const hideLoadingUserInfo = () => {
  return {
    type: actionTypes.STOP_LOADING_USER_INFO,
  };
};

export const userInfoLoaded = (data) => {
  return {
    type: actionTypes.USER_INFO_LOADED,
    data,
  };
};

export const selectVehicle = (data) => {
  return {
    type: actionTypes.VEHICLE_SELECTED,
    data,
  };
};

export const getUserInfo = () => {
  return async (dispatch) => {
    dispatch(showLoadingUserInfo());
    const { data, error } = await wrapper(user.getInfo(), dispatch);
    if (error) {
      dispatch(failed(error));
    } else {
      dispatch(userInfoLoaded(data));
    }
    dispatch(hideLoadingUserInfo(data));
  };
};
