import { useAppSelector } from './redux'

export function useAuth() {
  const { cliente, pronto } = useAppSelector((state) => state.auth)
  return { cliente, pronto, daEquipa: !!cliente && cliente.papel !== 'CLIENTE' }
}
