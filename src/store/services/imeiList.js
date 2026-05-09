import axios from './axios';

const apiEndpoint = '/Imei';

export const auth = {
  add: (data) => axios.post(apiEndpoint + `/Add`, data),
  addList: (data) => axios.post(apiEndpoint + `/AddList`, data),
  editSingle: (data) => axios.post(apiEndpoint + `/Edit`, data),
  get: (data) => axios.post(apiEndpoint + `/Get`, data),
  getAll: (data) => axios.get(apiEndpoint + `/GetAll`),
};
