import axios from './axios';

const apiEndpoint = '/Global';

export const auth = {
  add: (data) => axios.post(apiEndpoint + `/Add`, data),
};
