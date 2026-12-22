import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Cliente } from '@/interface/cliente.interface'

interface AuthState {
  cliente: Cliente | null
  /** Falso enquanto não se sabe se existe uma sessão aberta. */
  pronto: boolean
}

const initialState: AuthState = { cliente: null, pronto: false }

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    definirCliente: (state, action: PayloadAction<Cliente | null>) => {
      state.cliente = action.payload
      state.pronto = true
    },
  },
})

export const { definirCliente } = authSlice.actions
export default authSlice.reducer
