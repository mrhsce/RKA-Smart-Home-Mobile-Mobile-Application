import axios from 'axios';
import { API_URL } from '../../constants/constants';

const instance = axios.create({ baseURL: `${API_URL}` });
export const setAuthHeader = (token = null) => {
  if (token) {
    instance.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    console.log(token);
  } else {
    delete instance.defaults.headers.common['Authorization'];
  }
};

export default instance;
