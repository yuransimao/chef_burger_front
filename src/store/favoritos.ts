import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

/** Ids dos produtos favoritos de cada cliente que usa este navegador. */
type FavoritosState = Record<number, number[]>

const favoritosSlice = createSlice({
  name: 'favoritos',
  initialState: {} as FavoritosState,
  reducers: {
    alternarFavorito: (
      state,
      action: PayloadAction<{ clienteId: number; produtoId: number }>,
    ) => {
      const { clienteId, produtoId } = action.payload
      const actuais = state[clienteId] ?? []
      state[clienteId] = actuais.includes(produtoId)
        ? actuais.filter((id) => id !== produtoId)
        : [...actuais, produtoId]
    },
  },
})

export const { alternarFavorito } = favoritosSlice.actions
export default favoritosSlice.reducer
