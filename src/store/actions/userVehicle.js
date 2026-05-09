import * as actionTypes from '../types';
import wrapper from './wrapper';
import { failed } from './actionBase';
import { userVehicle } from '../services';
import { actionBase } from './index';
import {getUserInfo} from "./user";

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

export const addOrUpdateVehicle = (vehicleData, successCallback = () => {}, failureCallback = () => {}) => {
  return async (dispatch) => {
    dispatch(showLoadingUserInfo());
    console.log(vehicleData);
    const { data, error } = await wrapper(userVehicle.add(vehicleData), dispatch);
    if (error) {
      dispatch(failed(error));
      failureCallback();
    } else {
      dispatch(
        actionBase.showToast('success', 'ویرایش موفق', 'اطلاعات دستگاه با موفقیت به‌روز شد')
      );
      dispatch(getUserInfo());
      successCallback();
    }
    dispatch(hideLoadingUserInfo(data));
  };
};

export const deleteVehicle = (id, successCallback = () => {}, failureCallback = () => {}) => {
  return async (dispatch) => {
    dispatch(showLoadingUserInfo());
    const { data, error } = await wrapper(userVehicle.delete(id), dispatch);
    if (error) {
      dispatch(failed(error));
      failureCallback();
    } else {
      dispatch(
          actionBase.showToast('success', 'حذف موفق', 'دستگاه با موفقیت حذف شد')
      );
      dispatch(getUserInfo());
      successCallback();
    }
    dispatch(hideLoadingUserInfo(data));
  };
};
