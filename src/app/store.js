import { configureStore } from '@reduxjs/toolkit';
import counterReducer from '../features/counter/counterSlice';
import authReducer from '../reducers/authReducer';
import rbacReducer from '../reducers/rbacReducer';
import userReducer from '../reducers/userReducer';

export const store = configureStore({
  reducer: {
    counter: counterReducer,
    auth: authReducer,
    user: userReducer,
    rbac: rbacReducer,
  },
});

export const currentState = store.getState();
