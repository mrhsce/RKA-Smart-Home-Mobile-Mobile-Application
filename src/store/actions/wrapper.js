import { resolveMessage, showToast } from '../../utils';
import { logout } from './auth';

export default (promise, dispatch = null) =>
  promise
    .then(({ data }) => ({ data: data, error: null }))
    .catch((error) => {
      let errorType = error.response.data ? error.response.data.resultActio : 'error.network';
      let status = error.response.status;
      let message = resolveMessage(errorType);
      if (message) {
        showToast('error', 'خطا', message ? message : error);
      } else {
        if (status == 401) {
          showToast('error', 'خطا!', 'خطا در احزار هویت');
          if (dispatch) {
            dispatch(logout());
          }
        } else {
          showToast('error', 'خطا', errorType);
        }
      }
      return { error, data: null };
    });
