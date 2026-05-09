import axios from './axios';

const apiEndpoint = '/EventMain';

export const event = {
  getSingle: (data) => axios.post(apiEndpoint + `/Get`, data),
  getAll: () => axios.get(apiEndpoint + `/GetAll`),
  add: (data) => axios.post(apiEndpoint + `/Add`, data),
  editSingle: (data) => axios.post(apiEndpoint + `/Edit`, data),
};
