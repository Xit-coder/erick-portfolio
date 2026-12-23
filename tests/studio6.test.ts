import { describe, expect, it } from 'vitest'
import { brief, changeSegment, initialConfig, limits, parseConfig, presets, type StudioConfig } from '../src/studio/config'

describe('Estúdio Digital', () => {
  it('adapta exemplos ao segmento e conserva a escrita do visitante', () => {
    const architecture = changeSegment(initialConfig, 'arquitetura')
    expect(architecture).toMatchObject(presets.arquitetura)
    expect(changeSegment({ ...architecture, brand: 'Ana' }, 'fotografia'))
      .toMatchObject({ brand: 'Ana', headline: presets.fotografia.headline })
    expect(changeSegment({ ...architecture, headline: 'Um olhar' }, 'cafeteria').headline).toBe('Um olhar')
  })

  it('aceita a configuração salva sem carregar chaves ou valores inválidos', () => {
    const saved = { ...initialConfig, palette: 'oceano', brand: 'X'.repeat(200), extra: 45 }
    expect(parseConfig(JSON.stringify(saved))).toEqual({
      ...initialConfig, palette: 'oceano', brand: 'X'.repeat(limits.brand),
    })
    for (const value of [null, 'not JSON', '{}', 'null', JSON.stringify({ ...saved, sections: [] }),
      JSON.stringify({ ...saved, palette: '__proto__' }), JSON.stringify({ ...saved, headline: 45 }),
      JSON.stringify({ ...saved, type: 'constructor' }), JSON.stringify({ ...saved, motion: ['off'] })]) {
      expect(parseConfig(value)).toEqual(initialConfig)
    }
  })

  it('inclui no briefing as escolhas editadas e apenas as seções marcadas', () => {
    const config: StudioConfig = {
      brand: 'Fio', headline: 'Um retrato', type: 'catalogo', segment: 'fotografia',
      theme: 'dark', palette: 'oliva', font: 'mono', style: 'compacto', motion: 'off',
      sections: { apresentacao: false, servicos: true, galeria: false, contato: true },
    }
    expect(parseConfig(JSON.stringify(config))).toEqual(config)
    const text = brief(config)
    for (const choice of ['Fio', 'Um retrato', 'Catálogo', 'Fotografia', 'Escuro', 'Oliva',
      'Monoespaçada', 'Compacto', 'Sem animação', 'Serviços, Contato']) expect(text).toContain(choice)
    expect(text).not.toMatch(/Apresentação|Galeria/)
    expect(text.length).toBeLessThan(1800)
  })
})
