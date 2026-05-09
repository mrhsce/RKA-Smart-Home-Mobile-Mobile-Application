import axios from './axios';
const apiEndpoint = '/User';

export const user = {
  addUserInfo: (data) => axios.post(apiEndpoint + `/Own/Edit`, data),
  signUp: (data) => axios.post(apiEndpoint + `/SignUp`, data),
  changePassFromPanel: (data) => axios.post(apiEndpoint + `/Own/ChangePassword`, data),
  login: (PhoneNumber, Password) => axios.post(apiEndpoint + `/Login`, { PhoneNumber, Password }),
  getInfo: () => {
    return axios.get(apiEndpoint + `/GetInfo`);
  },
};
