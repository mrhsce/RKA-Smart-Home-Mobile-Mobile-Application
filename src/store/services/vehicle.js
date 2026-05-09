import axios from './axios';

const apiEndpoint = '/Vehicle';

export const auth = {
  getAll: () => axios.get(apiEndpoint + `/GetAll`),
};
