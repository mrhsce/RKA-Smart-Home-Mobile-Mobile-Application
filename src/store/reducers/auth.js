import * as actionTypes from '../types';
import { updateState } from './state';
import { setAuthHeader } from '../services/axios';

const initialState = {
  token: null,
  onBoarding: false,
  step: 0,
  loading: false,
  loadingToken: false,
  redirectPath: '/dashboard',
};

const authSuccess = (state, action) => {
  setAuthHeader(action.data.token);
  return updateState(state, {
    token: action.data.token,
    onBoarding: action.data.newUser,
    confirmType: null,
    rule: null,
    error: null,
    loading: false,
  });
};
const authVerify = (state, action) => {
  return updateState(state, {
    confirmType: action.data.status,
    acceptedRules: action.data.rule,
    step: 1,
  });
};
const authVerifySuccess = (state, action) => {
  return updateState(state, { confirmType: null, step: 0 });
};

const setAuthRedirectPath = (state, action) => {
  return updateState(state, { redirectPath: action.path });
};

const reducer = (state = initialState, action) => {
  switch (action.type) {
    case actionTypes.AUTH_LOADING_TOKEN_SHOW:
      return updateState(state, { loadingToken: true });
    case actionTypes.AUTH_LOADING_TOKEN_HIDE:
      return updateState(state, { loadingToken: false });
    case actionTypes.START_LOADING_FOR_AUTH:
      return updateState(state, { loading: true });
    case actionTypes.STOP_LOADING_FOR_AUTH:
      return updateState(state, { loading: false });
    case actionTypes.AUTH_SUCCESS:
      return authSuccess(state, action);
    case actionTypes.AUTH_VERIFY:
      return authVerify(state, action);
    case actionTypes.AUTH_CHANGE_NUMBER:
      return updateState(state, { step: 0 });
    case actionTypes.AUTH_VERIFY_SUCCESS:
      return authVerifySuccess(state, action);
    case actionTypes.AUTH_REDIRECT_PATH:
      return setAuthRedirectPath(state, action);
    default:
      return state;
  }
};

export default reducer;
