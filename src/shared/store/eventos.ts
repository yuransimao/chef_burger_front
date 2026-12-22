import { createAction } from '@reduxjs/toolkit'

/** A pessoa saiu ou trocou de conta: nenhum dado da anterior pode ficar. */
export const contaMudou = createAction('sessao/contaMudou')
