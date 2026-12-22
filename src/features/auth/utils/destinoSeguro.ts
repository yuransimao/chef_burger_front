/** Página para onde ir depois do login. Só aceita caminhos deste site. */
export function destinoSeguro(voltar: string | string[] | undefined) {
  if (typeof voltar !== 'string') return '/'
  const base = 'http://interno'
  try {
    const url = new URL(voltar, base)
    return url.origin === base ? url.pathname + url.search : '/'
  } catch {
    return '/'
  }
}
