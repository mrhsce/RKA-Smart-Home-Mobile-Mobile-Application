import * as actionTypes from '../types';
import { isNetworkAvailable } from '../../utils';

export const showLoading = () => {
  return {
    type: actionTypes.START_LOADING,
  };
};
export const hideLoading = () => {
  return {
    type: actionTypes.STOP_LOADING,
  };
};

export const showSignOutOverlay = () => {
  return {
    type: actionTypes.OVERLAY_SHOW_SIGNOUT,
  };
};

export const hideSignOutOverlay = () => {
  return {
    type: actionTypes.OVERLAY_HIDE_SIGNOUT,
  };
};

export const showAssertionOverlay = (
  acceptCallBack,
  message = 'آیا از انجام این کار مطمئن هستید؟',
  title = 'احراز اطمینان',
  acceptTitle = 'بله',
  rejectTitle = 'خیر',
  rejectCallBack = () => {}
) => {
  console.log('Hello');
  return {
    type: actionTypes.OVERLAY_SHOW_ASSERTION,
    data: { acceptCallBack, rejectCallBack, title, message, acceptTitle, rejectTitle },
  };
};

export const hideAssertionOverlay = () => {
  return {
    type: actionTypes.OVERLAY_HIDE_ASSERTION,
  };
};

export const networkConnected = () => {
  return {
    type: actionTypes.NETWORK_CONNECTED,
  };
};

export const networkDisconnected = () => {
  return {
    type: actionTypes.NETWORK_DISCONNECTED,
  };
};

export const onFailed = () => {
  return {
    type: actionTypes.FAILED,
  };
};

export const failed = (error) => {
  return async (dispatch) => {
    await isNetworkAvailable().then((connected) => {
      if (connected) {
        dispatch(onFailed());
      } else {
        dispatch(networkDisconnected());
      }
    });
  };
};

export const clearError = () => {
  return { type: actionTypes.CLEAR_ERROR };
};

export const showToast = (type = 'error', title = null, message = null) => {
  return { type: actionTypes.SHOW_TOAST, data: { type, title, message } };
};

export const hideToast = () => {
  return { type: actionTypes.CLEAR_TOAST };
};

export const showSetupUpdated = (data) => {
  return {
    type: actionTypes.SHOW_SETUP_UPDATED,
    data,
  };
};

export const checkNetwork = () => {
  return async (dispatch) => {
    let isConnected = true;
    await isNetworkAvailable().then((connected) => {
      isConnected = connected;
    });
    if (isConnected) {
      dispatch(networkConnected());
    } else {
      dispatch(networkDisconnected());
    }
  };
};
