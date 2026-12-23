import { readStorage, writeStorage } from '../lib/browser'

export type StudioDevice = 'desktop' | 'tablet' | 'mobile'
export type StudioConfig = {
  brand: string
  segment: 'cafeteria' | 'arquitetura' | 'fotografia'
  type: 'portfolio' | 'negocio' | 'catalogo'
  palette: 'terracota' | 'oceano' | 'oliva'
  theme: 'light' | 'dark'
  font: 'editorial' | 'moderna' | 'mono'
  style: 'amplo' | 'compacto'
  motion: 'off' | 'suave' | 'expressiva'
  headline: string
  sections: { apresentacao: boolean; servicos: boolean; galeria: boolean; contato: boolean }
}

export const options = {
  segment: { cafeteria: 'Cafeteria', arquitetura: 'Arquitetura', fotografia: 'Fotografia' },
  type: { portfolio: 'Portfólio profissional', negocio: 'Landing page de negócio', catalogo: 'Catálogo' },
  palette: { terracota: 'Terracota', oceano: 'Oceano', oliva: 'Oliva' },
  theme: { light: 'Claro', dark: 'Escuro' },
  font: { editorial: 'Editorial', moderna: 'Moderna', mono: 'Monoespaçada' },
  style: { amplo: 'Amplo', compacto: 'Compacto' },
  motion: { off: 'Sem animação', suave: 'Suave', expressiva: 'Expressiva' },
  sections: { apresentacao: 'Apresentação', servicos: 'Serviços', galeria: 'Galeria', contato: 'Contato' },
} as const

export const presets = {
  cafeteria: { brand: 'Casa Torra', headline: 'Café de origem, perto de casa.' },
  arquitetura: { brand: 'Estúdio Vão', headline: 'Espaços para viver com calma.' },
  fotografia: { brand: 'Lume', headline: 'Retratos de um tempo sem pressa.' },
}

export const initialConfig: StudioConfig = {
  ...presets.cafeteria,
  segment: 'cafeteria',
  type: 'negocio',
  palette: 'terracota',
  theme: 'light',
  font: 'editorial',
  style: 'amplo',
  motion: 'suave',
  sections: { apresentacao: true, servicos: true, galeria: true, contato: true },
}

export const limits = { brand: 36, headline: 90 }
const key = 'eh-studio-v1'

export function changeSegment(config: StudioConfig, segment: StudioConfig['segment']): StudioConfig {
  const previous = presets[config.segment]
  const next = presets[segment]
  return {
    ...config, segment,
    brand: config.brand === previous.brand ? next.brand : config.brand,
    headline: config.headline === previous.headline ? next.headline : config.headline,
  }
}

// Only persist explicit saves. Treat browser storage as untrusted input.
export function parseConfig(raw: string | null): StudioConfig {
  if (!raw) return initialConfig
  try {
    const saved = JSON.parse(raw)
    const valid = { ...initialConfig, sections: { ...initialConfig.sections } }
    for (const name of ['brand', 'headline'] as const) {
      if (typeof saved[name] !== 'string') return initialConfig
      valid[name] = saved[name].slice(0, limits[name])
    }
    for (const name of ['segment', 'type', 'palette', 'theme', 'font', 'style', 'motion'] as const) {
      if (typeof saved[name] !== 'string' || !Object.hasOwn(options[name], saved[name])) return initialConfig
      Object.assign(valid, { [name]: saved[name] })
    }
    for (const name of Object.keys(options.sections) as (keyof StudioConfig['sections'])[]) {
      if (typeof saved.sections[name] !== 'boolean') return initialConfig
      valid.sections[name] = saved.sections[name]
    }
    return valid
  } catch {
    return initialConfig
  }
}

export const loadConfig = () => parseConfig(readStorage(key))

export function saveConfig(config: StudioConfig) {
  const raw = JSON.stringify(config)
  writeStorage(key, raw)
  return readStorage(key) === raw
}

export function brief(config: StudioConfig) {
  const activeSections = (Object.keys(options.sections) as (keyof StudioConfig['sections'])[])
    .filter(name => config.sections[name]).map(name => options.sections[name])
  return [
    'Olá, Erick! Quero um site como o que montei no Estúdio Digital.',
    '',
    'Marca — ' + (config.brand.trim() || 'A definir'),
    'Segmento — ' + options.segment[config.segment],
    'Tipo de site — ' + options.type[config.type],
    'Chamada — ' + (config.headline.trim() || 'A definir'),
    'Paleta — ' + options.palette[config.palette],
    'Tema — ' + options.theme[config.theme],
    'Tipografia — ' + options.font[config.font],
    'Estilo — ' + options.style[config.style],
    'Animação — ' + options.motion[config.motion],
    'Seções — ' + (activeSections.join(', ') || 'Apenas o destaque inicial'),
  ].join('\n')
}
