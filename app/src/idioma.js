import { createContext, useContext } from 'react'

// Textos del idioma activo (ver textos.js).
export const IdiomaCtx = createContext(null)
export const useT = () => useContext(IdiomaCtx)
