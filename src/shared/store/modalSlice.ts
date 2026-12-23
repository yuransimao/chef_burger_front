import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export type Modal = 'login' | 'reserva' | 'carrinho' | 'pedido' | 'mais' | 'gestao'

const modalSlice = createSlice({
  name: 'modal',
  initialState: { aberto: null as Modal | null },
  reducers: {
    abrirModal: (state, action: PayloadAction<Modal>) => {
      state.aberto = action.payload
    },
    fecharModal: (state) => {
      state.aberto = null
    },
  },
})

export const { abrirModal, fecharModal } = modalSlice.actions
export default modalSlice.reducer
