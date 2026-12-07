// Transizione da usare per il prossimo cambio di schermata (una sola volta).
// 'none' = nessuna dissolvenza generale (la schermata gestisce da sola l'animazione)
export const transition = {
  next: null,
  take() { const t = this.next; this.next = null; return t },
}
