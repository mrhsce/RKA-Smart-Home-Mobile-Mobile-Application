import axios from './axios';

const apiEndpoint = '/UserVehicle';

export const userVehicle = {
  getAll: () => axios.get(apiEndpoint + `/GetAll`),
  getGpsData: () => axios.get(apiEndpoint + `/GetGpsData`),
  add: (data) => axios.post(apiEndpoint + `/AddOrEdit`, data),
  delete: (id) => axios.delete(apiEndpoint + `/Delete?Id=${id}`),
  getVehicleDetails: (data) => axios.post(apiEndpoint + `/GetVehicleDetails`, data),
  editVehicleDetails: (data) => axios.post(apiEndpoint + `/EditVehicleDetails`, data),
};
