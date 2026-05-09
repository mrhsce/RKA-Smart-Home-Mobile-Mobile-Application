import * as actionTypes from '../types';
import { updateState } from './state';

const initialState = {
  loading: false,
  userInfo: {},
  vehicles: [],
  selectedVehicle: null,
};

const reducer = (state = initialState, { data, type }) => {
  switch (type) {
    case actionTypes.START_LOADING_USER_INFO:
      return updateState(state, { loading: true });
    case actionTypes.STOP_LOADING_USER_INFO:
      return updateState(state, { loading: false });
    case actionTypes.USER_INFO_LOADED:
      let updateStated = { vehicles: data.Vehicles };
      if (data.User) {
        updateStated.userInfo = data.User;
      }
      if (state.selectedVehicle) {
        let vehicle = data.Vehicles.find(
          (c) => c.Vehicle?._id == state.selectedVehicle.Vehicle?._id
        );
        if (vehicle) {
          state.selectedVehicle = vehicle;
        }
      }
      return updateState(state, updateStated);
    case actionTypes.VEHICLE_SELECTED:
      return updateState(state, { selectedVehicle: data });
    default:
      return state;
  }
};

export default reducer;
