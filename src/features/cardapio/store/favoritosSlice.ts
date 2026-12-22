import { createSlice, type PayloadAction } from '@reduxjs/toolkit'

export interface FavoritosDoCliente {
  ids: number[]
  /** Mudanças que o servidor ainda não confirmou: true para guardar, false para remover. */
  pendentes: Record<number, boolean>
}

/** Favoritos de cada cliente que usa este navegador. A cópia principal está no servidor. */
type FavoritosState = Record<number, FavoritosDoCliente>

const aplicar = (ids: number[], produtoId: number, favorito: boolean) => {
  const outros = ids.filter((id) => id !== produtoId)
  return favorito ? [...outros, produtoId] : outros
}

/**
 * Antes, os favoritos só existiam no navegador, como uma lista de ids por cliente.
 * Ficam todos pendentes, para serem guardados na conta.
 */
export const converterFavoritosAntigos = (antigos: object = {}): FavoritosState =>
  Object.fromEntries(
    Object.entries(antigos)
      .filter(([, ids]) => Array.isArray(ids))
      .map(([clienteId, ids]: [string, number[]]) => [
        clienteId,
        { ids, pendentes: Object.fromEntries(ids.map((id) => [id, true])) },
      ]),
  )

const favoritosSlice = createSlice({
  name: 'favoritos',
  initialState: {} as FavoritosState,
  reducers: {
    mudarFavorito: (
      state,
      action: PayloadAction<{ clienteId: number; produtoId: number; favorito: boolean }>,
    ) => {
      const { clienteId, produtoId, favorito } = action.payload
      const { ids, pendentes } = (state[clienteId] ??= { ids: [], pendentes: {} })
      state[clienteId].ids = aplicar(ids, produtoId, favorito)
      pendentes[produtoId] = favorito
    },
    /** Se entretanto a pessoa mudou de ideias, a nova mudança continua pendente. */
    confirmarFavorito: (
      state,
      action: PayloadAction<{ clienteId: number; produtoId: number; favorito: boolean }>,
    ) => {
      const { clienteId, produtoId, favorito } = action.payload
      const pendentes = state[clienteId]?.pendentes
      if (pendentes?.[produtoId] === favorito) delete pendentes[produtoId]
    },
    receberFavoritos: (state, action: PayloadAction<{ clienteId: number; ids: number[] }>) => {
      const { clienteId, ids } = action.payload
      const pendentes = state[clienteId]?.pendentes ?? {}
      state[clienteId] = {
        ids: Object.entries(pendentes).reduce(
          (lista, [id, favorito]) => aplicar(lista, Number(id), favorito),
          ids,
        ),
        pendentes,
      }
    },
  },
})

export const { mudarFavorito, confirmarFavorito, receberFavoritos } = favoritosSlice.actions
export default favoritosSlice.reducer
