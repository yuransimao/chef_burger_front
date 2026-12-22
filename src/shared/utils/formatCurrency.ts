const kwanza = new Intl.NumberFormat('pt-AO', { style: 'currency', currency: 'AOA' })

export const FormatCurrency = (valor: number | string) => kwanza.format(Number(valor))
