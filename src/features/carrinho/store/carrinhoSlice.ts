import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import { contaMudou } from '@/shared/store/eventos'
import type { ItemCarrinho } from '../types/carrinho'

export const QUANTIDADE_MAXIMA = 99

interface CarrinhoState {
  itens: ItemCarrinho[]
}

const initialState: CarrinhoState = { itens: [] }

const carrinhoSlice = createSlice({
  name: 'carrinho',
  initialState,
  reducers: {
    adicionarAoCarrinho: (state, action: PayloadAction<ItemCarrinho['produto']>) => {
      const produto = action.payload
      const item = state.itens.find((i) => i.id === produto.id)
      if (item) {
        item.produto = produto
        item.quantidade = Math.min(item.quantidade + 1, QUANTIDADE_MAXIMA)
      } else {
        state.itens.push({ id: produto.id, produto, quantidade: 1 })
      }
    },
    incrementarQuantidade: (state, action: PayloadAction<number>) => {
      const item = state.itens.find((i) => i.id === action.payload)
      if (item && item.quantidade < QUANTIDADE_MAXIMA) item.quantidade += 1
    },
    decrementarQuantidade: (state, action: PayloadAction<number>) => {
      const item = state.itens.find((i) => i.id === action.payload)
      if (item && item.quantidade > 1) item.quantidade -= 1
      else state.itens = state.itens.filter((i) => i.id !== action.payload)
    },
    removerDoCarrinho: (state, action: PayloadAction<number>) => {
      state.itens = state.itens.filter((i) => i.id !== action.payload)
    },
    limparCarrinho: (state) => {
      state.itens = []
    },
  },
  extraReducers: (builder) => {
    builder.addCase(contaMudou, () => initialState)
  },
})

export const {
  adicionarAoCarrinho,
  incrementarQuantidade,
  decrementarQuantidade,
  removerDoCarrinho,
  limparCarrinho,
} = carrinhoSlice.actions

export default carrinhoSlice.reducer
