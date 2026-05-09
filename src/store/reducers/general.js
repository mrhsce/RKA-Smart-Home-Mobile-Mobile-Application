import * as actionTypes from '../types';
import { updateState } from './state';
import { SHOW_SETUP_UPDATED } from '../types';

const initialState = {
  error: null,
  loading: false,
  showSignOut: false,
  showAssertion: false,
  showSetup: false,
  toastVisible: false,
  toastType: null,
  toastTitle: null,
  toastMessage: null,
  networkConnected: true,
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.CLEAR_TOAST:
      return updateState(state, { toastVisible: false });
    case actionTypes.SHOW_TOAST:
      return updateState(state, {
        toastVisible: true,
        toastType: action.data.type,
        toastTitle: action.data.title,
        toastMessage: action.data.message,
      });
    case actionTypes.SHOW_SETUP_UPDATED:
      return updateState(state, { showSetup: action.data });
    case actionTypes.NETWORK_CONNECTED:
      return updateState(state, { networkConnected: true });
    case actionTypes.NETWORK_DISCONNECTED:
      return updateState(state, { networkConnected: false });
    case actionTypes.START_LOADING:
      return updateState(state, { loading: true });
    case actionTypes.STOP_LOADING:
      return updateState(state, { loading: false });
    case actionTypes.FAILED:
      return updateState(state, { error: action.error });
    case actionTypes.CLEAR_ERROR:
      return updateState(state, { error: '' });
    case actionTypes.OVERLAY_SHOW_SIGNOUT:
      return updateState(state, { showSignOut: true });
    case actionTypes.OVERLAY_HIDE_SIGNOUT:
      return updateState(state, { showSignOut: false });
    case actionTypes.OVERLAY_SHOW_ASSERTION:
      return updateState(state, {
        showAssertion: true,
        acceptCallBack: action.data.acceptCallBack,
        rejectCallBack: action.data.rejectCallBack,
        message: action.data.message,
        title: action.data.title,
        acceptTitle: action.data.acceptTitle,
        rejectTitle: action.data.rejectTitle,
      });
    case actionTypes.OVERLAY_HIDE_ASSERTION:
      return updateState(state, {
        showAssertion: false,
        acceptCallBack: null,
        rejectCallBack: null,
        message: null,
        title: null,
        acceptTitle: null,
        rejectTitle: null,
      });
    default:
      return state;
  }
};

export default reducer;
