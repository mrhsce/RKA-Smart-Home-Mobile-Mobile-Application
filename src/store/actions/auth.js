import * as actionTypes from '../types';
import wrapper from './wrapper';
import { auth, user } from '../services';
import { failed } from './actionBase';
import { setAuthHeader } from '../services/axios';
import * as actionBase from './actionBase';
import { userInfoLoaded } from './user';
import * as actions from './index';
import SMSUserConsent from 'react-native-sms-user-consent';

export const showLoading = () => {
  return {
    type: actionTypes.START_LOADING_FOR_AUTH,
  };
};
export const hideLoading = () => {
  return {
    type: actionTypes.STOP_LOADING_FOR_AUTH,
  };
};

export const authSuccess = (data) => {
  return {
    type: actionTypes.AUTH_SUCCESS,
    data,
  };
};

export const authVerify = (data) => {
  return {
    type: actionTypes.AUTH_VERIFY,
    data,
  };
};
export const gotoStepOne = () => {
  return {
    type: actionTypes.AUTH_CHANGE_NUMBER,
  };
};
export const authVerifySuccess = () => {
  return {
    type: actionTypes.AUTH_VERIFY_SUCCESS,
  };
};

const logoutBase = () => {
  return {
    type: actionTypes.AUTH_LOGOUT,
  };
};
export const logout = () => {
  return async (dispatch, getState) => {
    dispatch(logoutBase());
    dispatch(actions.socket.stopSocket());
    dispatch(actionBase.hideSignOutOverlay());
    setAuthHeader();
  };
};

export const oauth = (PhoneNumber) => {
  return async (dispatch) => {
    dispatch(showLoading());
    const { data, error } = await wrapper(auth.getCode(PhoneNumber));
    dispatch(hideLoading());
    if (error) {
      dispatch(actionBase.showToast('error', 'خطا', 'شماره نامعتبر است.'));
      return dispatch(failed(error));
    } else {
      try {
        dispatch(authVerify(data));
        const message = await SMSUserConsent.listenOTP();
        const re = new RegExp('\\d{6}');
        const myArray = re.exec(message.receivedOtpMessage);
        if (myArray.length > 0) {
          dispatch(authVerifyToken(PhoneNumber, myArray[0]));
        }
      } catch (e) {
        console.error('SMSUserConsent Error ' + e);
      }
    }
  };
};

export const authVerifyToken = (PhoneNumber, Code) => {
  return async (dispatch) => {
    dispatch(showLoading());
    const { data, error } = await wrapper(auth.checkCode(PhoneNumber, Code));
    if (error) {
      dispatch(actionBase.showToast('error', 'خطا', 'کد نادرست است'));
      dispatch(hideLoading());
      return dispatch(failed(error));
    } else {
      try {
        SMSUserConsent.removeOTPListener();
      } catch (e) {
        // error
      }
    }
    if (data.token) {
      dispatch(actions.socket.startSocket(data.token));
    }
    dispatch(authSuccess(data));
    dispatch(userInfoLoaded(data));
    dispatch(hideLoading());
  };
};

export const userLogin = (PhoneNumber, Password) => {
  return async (dispatch) => {
    dispatch(showLoading());
    const { data, error } = await wrapper(user.login(PhoneNumber, Password));
    if (error) {
      dispatch(actionBase.showToast('error', 'خطا', 'مشخصات نادرست است'));
      dispatch(hideLoading());
      return dispatch(failed(error));
    }
    console.log(data.token);
    if (data.token) {
      dispatch(actions.socket.startSocket(data.token));
    }
    dispatch(authSuccess(data));
    dispatch(userInfoLoaded(data));
    dispatch(hideLoading());
  };
};

export const changeNumber = () => {
  return async (dispatch) => {
    dispatch(gotoStepOne());
  };
};
