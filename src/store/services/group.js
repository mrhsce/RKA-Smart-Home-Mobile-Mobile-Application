import axios from './axios';

const apiEndpoint = '/Group';

export const auth = {
  add: (data) => axios.post(apiEndpoint + `/Add`, data),
};
