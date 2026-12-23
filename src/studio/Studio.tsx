import { useEffect, useId, useRef, useState, type RefObject } from 'react'
import {
  ArrowRight, Check, Download, Eye, Monitor, Moon, RotateCcw, Save, SlidersHorizontal,
  Smartphone, Sun, Tablet,
} from 'lucide-react'
import {
  brief, changeSegment, initialConfig, limits, loadConfig, options, saveConfig,
  type StudioConfig, type StudioDevice,
} from './config'
import Preview from './Preview'
import './studio.css'

const devices = [
  ['desktop', 'Desktop', Monitor], ['tablet', 'Tablet', Tablet], ['mobile', 'Celular', Smartphone],
] as const
const samples = {
  terracota: ['#a34023', '#fbf6ed'], oceano: ['#135880', '#eef7fc'], oliva: ['#4b6129', '#f6f7e9'],
}

function defaultDevice(): StudioDevice {
  return typeof window !== 'undefined' && window.matchMedia('(max-width: 760px)').matches ? 'mobile' : 'desktop'
}

function downloadBrief(text: string) {
  const link = document.createElement('a')
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }))
  link.download = 'briefing-erick-hatano.txt'
  link.href = url
  link.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}

function Choice<T extends string>({ label, value, choices, select }: {
  label: string
  value: T
  choices: Record<T, string>
  select: (value: T) => void
}) {
  const id = useId()
  return <div className="st-field">
    <label htmlFor={id}>{label}</label>
    <select id={id} value={value} onChange={e => select(e.target.value as T)}>
      {(Object.keys(choices) as T[]).map(item => <option key={item} value={item}>{choices[item]}</option>)}
    </select>
  </div>
}

export type StudioDraft = { config: StudioConfig; device: StudioDevice; showPreview: boolean }

export default function Studio({ draft, onContact }: {
  draft: RefObject<StudioDraft | null>
  onContact: (brief: string) => void
}) {
  const [config, setConfig] = useState(() => draft.current?.config ?? loadConfig())
  const [device, setDevice] = useState(() => draft.current?.device ?? defaultDevice())
  const [showPreview, setShowPreview] = useState(() => draft.current?.showPreview ?? false)
  const [status, setStatus] = useState('')
  const controls = useRef<HTMLDivElement>(null)
  const brandId = useId()
  const headlineId = useId()

  useEffect(() => {
    draft.current = { config, device, showPreview }
  }, [draft, config, device, showPreview])

  function update(change: Partial<StudioConfig>) {
    setConfig(previous => ({ ...previous, ...change }))
    setStatus('')
  }

  function reset() {
    setConfig(initialConfig)
    setDevice(defaultDevice())
    if (controls.current) controls.current.scrollTop = 0
    setStatus(saveConfig(initialConfig) ? 'Padrões restaurados.' : 'Padrões restaurados só nesta visita.')
  }

  function contact() {
    onContact(brief(config))
  }

  return <div className="studio" data-pane={showPreview ? 'view' : 'edit'}>
    <div className="st-switch" role="group" aria-label="Modo do Estúdio">
      <button aria-pressed={!showPreview} onClick={() => setShowPreview(false)}>
        <SlidersHorizontal size={16}/>Personalizar
      </button>
      <button aria-pressed={showPreview} onClick={() => setShowPreview(true)}>
        <Eye size={16}/>Prévia
      </button>
    </div>
    <div className="st-editor">
      <h2 className="st-heading"><SlidersHorizontal size={16}/>Personalizar</h2>
      <div className="st-controls" ref={controls}>
        <div className="st-field">
          <label htmlFor={brandId}>Nome da marca</label>
          <input id={brandId} value={config.brand} maxLength={limits.brand} autoComplete="off" placeholder="Sua marca"
            onChange={e => update({brand: e.target.value})}/>
        </div>
        <Choice label="Segmento" choices={options.segment} value={config.segment}
          select={segment => update(changeSegment(config, segment))}/>
        <Choice label="Tipo de site" choices={options.type} value={config.type}
          select={type => update({ type })}/>
        <div className="st-field">
          <label htmlFor={headlineId}>Chamada principal</label>
          <textarea id={headlineId} value={config.headline} maxLength={limits.headline} rows={2} placeholder="Uma frase para a abertura"
            onChange={e => update({headline: e.target.value})}/>
        </div>
        <fieldset className="st-palette">
          <legend>Paleta</legend>
          {(Object.keys(options.palette) as StudioConfig['palette'][]).map(palette =>
            <label key={palette}>
              <input type="radio" name="st-palette" checked={config.palette === palette}
                value={palette} onChange={() => update({ palette })}/>
              <span aria-hidden="true">
                {samples[palette].map(color => <i key={color} style={{ backgroundColor: color }}/>)}
                {config.palette === palette && <Check size={15} strokeWidth={3}/>}
              </span>
              {options.palette[palette]}
            </label>
          )}
        </fieldset>
        <fieldset className="st-theme">
          <legend>Tema do site</legend>
          {(['light', 'dark'] as const).map(theme =>
            <label key={theme}>
              <input type="radio" name="st-theme" value={theme} checked={config.theme === theme}
                onChange={() => update({ theme })}/>
              {theme === 'light' ? <Sun size={15}/> : <Moon size={15}/>}
              {options.theme[theme]}
            </label>
          )}
        </fieldset>
        <Choice label="Tipografia" choices={options.font} value={config.font}
          select={font => update({ font })}/>
        <div className="st-pair">
          <Choice label="Estilo" choices={options.style} value={config.style}
            select={style => update({ style })}/>
          <Choice label="Animação" choices={options.motion} value={config.motion}
            select={motion => update({ motion })}/>
        </div>
        <fieldset className="st-sections">
          <legend>Seções</legend>
          {(Object.keys(options.sections) as (keyof StudioConfig['sections'])[]).map(key =>
            <label key={key}>
              <input type="checkbox" checked={config.sections[key]}
                onChange={e => update({sections: {...config.sections, [key]: e.target.checked}})}/>
              {options.sections[key]}
            </label>
          )}
        </fieldset>
      </div>
    </div>
    <div className="st-output">
      <div className="st-heading">
        <span>Prévia</span>
        <div role="group" aria-label="Tamanho da prévia">
          {devices.map(([id, text, Icon]) =>
            <button key={id} title={text} aria-label={text} aria-pressed={device === id}
              onClick={() => setDevice(id)}><Icon size={16}/><span>{text}</span></button>
          )}
        </div>
      </div>
      <div className="studio-view">
        <Preview config={config} device={device} onContact={contact}/>
      </div>
    </div>
    <div className="st-footer">
      <div className="st-actions">
        <button title="Salvar neste navegador" aria-label="Salvar"
          onClick={() => setStatus(saveConfig(config) ? 'Salvo neste navegador.' : 'Não foi possível salvar. Exporte o briefing.')}>
          <Save size={17}/><span>Salvar</span>
        </button>
        <button title="Exportar briefing em texto" aria-label="Exportar briefing"
          onClick={() => { downloadBrief(brief(config)); setStatus('Download do briefing iniciado.') }}>
          <Download size={17}/><span>Exportar briefing</span>
        </button>
        <button title="Restaurar padrões" aria-label="Restaurar padrões" onClick={reset}>
          <RotateCcw size={17}/><span>Restaurar</span>
        </button>
        <button className="button primary" onClick={contact}>Quero um site assim <ArrowRight size={16}/></button>
      </div>
      <div className="st-status">
        <span>Demonstração local · Sem publicação</span>
        <span role="status">{status}</span>
      </div>
    </div>
  </div>
}
