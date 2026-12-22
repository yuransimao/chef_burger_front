'use client'

import { useEffect, useState } from 'react'
import { Provider } from 'react-redux'
import { persistStore } from 'redux-persist'
import { makeStore } from '@/store/store'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [store] = useState(makeStore)

  // Só depois da hidratação, para o HTML do servidor e o do navegador coincidirem.
  useEffect(() => {
    persistStore(store)
  }, [store])

  return <Provider store={store}>{children}</Provider>
}
