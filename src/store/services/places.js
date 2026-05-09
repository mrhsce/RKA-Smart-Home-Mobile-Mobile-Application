import axios from './axios';

const apiEndpointZone = '/Zone';
const apiEndpointRoute = '/Route';
const apiEndpointMarker = '/Marker';

export const auth = {
  getSingleZone: (data) => axios.post(apiEndpointZone + `/Get`, data),
  getAllZone: () => axios.get(apiEndpointZone + `/GetAll`),
  addZone: (data) => axios.post(apiEndpointZone + `/Add`, data),
  editSingleZone: (data) => axios.post(apiEndpointZone + `/Edit`, data),

  getSingleRoute: (data) => axios.post(apiEndpointRoute + `/Get`, data),
  getAllRoute: () => axios.get(apiEndpointRoute + `/GetAll`),
  addRoute: (data) => axios.post(apiEndpointRoute + `/Add`, data),
  editSingleRoute: (data) => axios.post(apiEndpointRoute + `/Edit`, data),

  getSingleMarker: (data) => axios.post(apiEndpointMarker + `/Get`, data),
  getAllMarker: () => axios.get(apiEndpointMarker + `/GetAll`),
  addMarker: (data) => axios.post(apiEndpointMarker + `/Add`, data),
  editSingleMarker: (data) => axios.post(apiEndpointMarker + `/Edit`, data),
};
