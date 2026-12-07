// Risolve un asset esportato da Figma (salvato in /public/assets).
// Uso: <img src={a('6d8c0.svg')} />
// (window.__ASSETS è usato solo dalla pagina di controllo con asset incorporati)
export const a = (file) => (typeof window !== 'undefined' && window.__ASSETS?.[file]) || `${import.meta.env.BASE_URL}assets/${file}`
