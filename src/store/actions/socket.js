import { failed, networkConnected, networkDisconnected } from './actionBase';
import { isNetworkAvailable } from '../../utils';
import io from 'socket.io-client';
import { GPS_UPDATE_INTERVAL, SOCKET_URL } from '../../constants/constants';
import { userInfoLoaded } from './user';
import { actionBase } from './index';

let socket;
let socketInterval;

export const startSocket = (token) => {
  return async (dispatch) => {
    socket = io(SOCKET_URL, {
      auth: {
        token: `Bearer ${token}`,
      },
    });
    socket.on('connect_error', (err) => {
      dispatch(actionBase.showToast('warning', 'داده GPS', 'مشکل در اتصال به سرور'));
    });
    socketInterval = setInterval(() => {
      console.log('Requested');
      socket.emit('GpsData');
    }, GPS_UPDATE_INTERVAL);

    socket.on('GpsData', (data) => {
      dispatch(userInfoLoaded(data));
      console.log('Updated');
    });
    socket.on('Alert', (data) => {
      console.log(data);
    });
  };
};

export const stopSocket = () => {
  return async () => {
    clearInterval(socketInterval);
  };
};
