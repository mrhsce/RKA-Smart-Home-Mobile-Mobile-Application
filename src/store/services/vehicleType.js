import axios from './axios';

const apiEndpoint = '/VehicleType';

export const auth = {
  add: (data) => axios.post(apiEndpoint + `/Add`, data),
  get: (data) => axios.post(apiEndpoint + `/Get`, data),
  edit: (data) => axios.post(apiEndpoint + `/Edit`, data),
  getAll: (data) => axios.get(apiEndpoint + `/GetAll`),
};
