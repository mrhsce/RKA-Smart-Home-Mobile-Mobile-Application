import { createStore, combineReducers, compose, applyMiddleware } from 'redux';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { persistStore, persistReducer } from 'redux-persist';
import thunk from 'redux-thunk';
import reducers from './reducers';
import { AUTH_LOGOUT } from './types';

const persistConfig = {
  key: 'root',
  storage: AsyncStorage,
  // whitelist: ['bookmarks']
};

const appReducer = combineReducers(reducers);

const rootReducer = (state, action) => {
  if (action.type === AUTH_LOGOUT) {
    return appReducer(undefined, action);
  }
  return appReducer(state, action);
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

let composeEnhancers = compose;

if (__DEV__) {
  composeEnhancers = window.__REDUX_DEVTOOLS_EXTENSION_COMPOSE__ || compose;
}

const store = createStore(persistedReducer, composeEnhancers(applyMiddleware(thunk)));

export default { store, persistor: persistStore(store) };
