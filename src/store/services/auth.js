import axios from './axios';

const apiEndpoint = '/SignUp/User';

export const auth = {
  checkPhone: (data) => axios.post(apiEndpoint + `/CheckPhone`, data),
  getCode: (phoneNumber) => axios.get(apiEndpoint + `/GetCode?PhoneNumber=${phoneNumber}`),
  checkCode: (PhoneNumber, Code) => axios.post(apiEndpoint + `/CheckCode`, { PhoneNumber, Code }),
  forgetPasswordGetCode: (data) => axios.post(apiEndpoint + `/GetCodeForgetPassword`, data),
  forgetPasswordCheckCode: (data) => axios.post(apiEndpoint + `/CheckCodeForget`, data),
};
