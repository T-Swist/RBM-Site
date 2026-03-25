import { configureStore } from '@reduxjs/toolkit';
import { persistStore, persistReducer } from 'redux-persist';
import storage from 'redux-persist/lib/storage';
import { combineReducers } from 'redux';

// Import your reducers here
 import authReducer from './slices/authSlice';
 import uiReducer from './slices/uiSlice';

const rootReducer = combineReducers({
  // Add your reducers here
   auth: authReducer,
   ui: uiReducer,
});

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['auth'], // Only persist auth reducer
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }),
});

export const persistor = persistStore(store);

// Infer the [RootState](cci:2://file:///c:/Users/ZONGEA%20TECHNOLOGY%2011/Desktop/RBM%20Site/client/src/store/index.ts:36:0-36:58) and [AppDispatch](cci:2://file:///c:/Users/ZONGEA%20TECHNOLOGY%2011/Desktop/RBM%20Site/client/src/store/index.ts:37:0-37:48) types from the store itself
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;