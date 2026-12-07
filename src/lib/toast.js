import { createContext, useContext } from 'react'

// Messaggio breve di conferma mostrato in basso (es. "Saved to favourites").
// Uso in una schermata:  const toast = useToast();  toast('Message sent')
export const ToastContext = createContext(() => {})
export const useToast = () => useContext(ToastContext)
