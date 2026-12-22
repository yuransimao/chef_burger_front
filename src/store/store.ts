import { combineReducers, configureStore } from '@reduxjs/toolkit'
import {
  FLUSH, PAUSE, PERSIST, PURGE, REGISTER, REHYDRATE, persistReducer,
} from 'redux-persist'
import createWebStorage from 'redux-persist/lib/storage/createWebStorage'
import authReducer from './auth'
import carrinhoReducer from './carrinho'
import favoritosReducer from './favoritos'
import modalReducer from './modalSlice'

// No servidor não há localStorage.
const storage =
  typeof window === 'undefined'
    ? {
        getItem: async () => null,
        setItem: async () => {},
        removeItem: async () => {},
      }
    : createWebStorage('local')

const reducer = persistReducer(
  { key: 'root', storage, whitelist: ['carrinho', 'favoritos'] },
  combineReducers({
    auth: authReducer,
    carrinho: carrinhoReducer,
    favoritos: favoritosReducer,
    modal: modalReducer,
  }),
)

export const makeStore = () =>
  configureStore({
    reducer,
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      }),
  })

export type AppStore = ReturnType<typeof makeStore>
export type AppState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
