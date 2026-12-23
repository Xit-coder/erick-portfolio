import { Fragment, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Aperture, ArrowDown, ArrowRight, ArrowUp, ArrowUpRight, ChevronLeft, ChevronRight, Coffee, DraftingCompass, Plus } from 'lucide-react'
import { useMotion, useReveal } from '../lib/motion'
import { options, presets, type StudioConfig, type StudioDevice } from './config'
import './preview.css'

const segments = {
  cafeteria: {
    Mark: Coffee,
    label: 'Cafeteria de bairro',
    intro: 'Da torra ao balcão',
    story: 'Moemos o café na hora e variamos o método de preparo de acordo com o grão. A cada semana, uma nova origem chega ao balcão.',
    services: 'Na casa',
    gallery: 'Pelo balcão',
    cover: 'Duas xícaras com café e leite sobre um balcão de madeira',
    items: [
      ['Coado na hora', 'Água quente em um filtro de café', 'Extração lenta em filtro de papel para uma bebida leve, de aroma delicado.'],
      ['Café gelado', 'Copo com café, leite e gelo', 'Café extraído a frio, servido sobre gelo com um toque de leite.'],
      ['Degustação', 'Três cafés diferentes vistos de cima', 'Uma seleção para comparar grãos de diferentes origens, do espresso ao coado.'],
    ],
  },
  arquitetura: {
    Mark: DraftingCompass,
    label: 'Arquitetura e interiores',
    intro: 'O caminho da luz',
    story: 'Antes da planta, observamos o percurso do sol. Projetamos casas e interiores a partir da luz que atravessa cada cômodo ao longo do dia.',
    services: 'Projetos',
    gallery: 'Espaços habitados',
    cover: 'Casa com volumes de madeira e vidro entre árvores ao entardecer',
    items: [
      ['Sala Jardim', 'Sala de estar banhada por luz natural', 'O desenho dos móveis acompanha as janelas e dá espaço para a luz do jardim.'],
      ['Casa Pátio', 'Sala integrada com escada, poltronas e janelas', 'A escada conecta dois pavimentos sem interromper a vista para o pátio.'],
      ['Loft Norte', 'Sala de pé-direito alto com painel de madeira', 'Um painel contínuo de madeira organiza os ambientes deste loft aberto.'],
    ],
  },
  fotografia: {
    Mark: Aperture,
    label: 'Fotografia de paisagem',
    intro: 'O tempo da fotografia',
    story: 'Volto ao mesmo lugar em diferentes estações. As fotografias desta série registram o instante em que o sol muda as cores de montanhas, lagos e estradas.',
    services: 'Séries autorais',
    gallery: 'Diário de viagem',
    cover: 'Perfil de uma montanha iluminada entre pinheiros',
    items: [
      ['Primeira luz', 'Luz atravessando montanhas e neblina', 'Os primeiros raios revelam camadas de relevo ainda cobertas pela neblina.'],
      ['Água quieta', 'Cabana junto a um lago que reflete os picos', 'Reflexos e pequenas construções às margens de um lago nas montanhas.'],
      ['Travessia', 'Estrada de asfalto entre paredões avermelhados', 'Um ensaio de estrada ao entardecer, entre o asfalto frio e as rochas cor de cobre.'],
    ],
  },
}

type Props = { config: StudioConfig; device: StudioDevice; onContact: () => void }
type Part = keyof StudioConfig['sections']
const parts = Object.keys(options.sections) as Part[]
const number = (index: number) => String(index + 1).padStart(2, '0')

export default function Preview({ config, device, onContact }: Props) {
  const { brand, type, segment, sections } = config
  const page = useRef<HTMLDivElement>(null)
  const [visibleFrame, setVisibleFrame] = useState(false)
  useEffect(() => {
    const el = page.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => setVisibleFrame(entry.isIntersecting))
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  const motion = useMotion() && visibleFrame && config.motion !== 'off'
  useReveal(page, motion)

  const detail = useRef<HTMLParagraphElement>(null)
  const [slide, setSlide] = useState(0)
  const [item, setItem] = useState<number | null>(null)
  const { Mark, items, ...copy } = segments[segment]
  const visible = parts.filter(key => sections[key])
  const destination = (type === 'portfolio' && sections.galeria ? 'galeria' : visible[0])
  const headline = config.headline.trim() || presets[segment].headline

  useEffect(() => {
    setSlide(0)
    setItem(null)
    page.current?.scrollTo({ top: 0, behavior: 'instant' })
  }, [type, segment])

  // Reveal only the missing part of the description. scrollIntoView would also
  // move the containing desktop window, displacing the controls in the editor.
  useLayoutEffect(() => {
    const root = page.current
    const text = detail.current
    if (!root || !text) return
    const reveal = (behavior: ScrollBehavior) => {
      const frame = root.getBoundingClientRect()
      const bounds = text.getBoundingClientRect()
      const delta = bounds.bottom > frame.bottom ? bounds.bottom - frame.bottom + 6
        : bounds.top < frame.top ? bounds.top - frame.top - 6 : 0
      if (delta) root.scrollBy({ top: delta, behavior })
    }
    reveal(motion ? 'smooth' : 'instant')
    if (typeof ResizeObserver === 'undefined' || typeof IntersectionObserver === 'undefined') return

    // Preserve a visible selection through a resize, without pulling someone
    // reading another part of the preview back up to the catalog.
    let reading = true
    let width = root.clientWidth
    let height = root.clientHeight
    const visibility = new IntersectionObserver(([entry]) => {
      reading = entry.intersectionRatio >= .99
    }, { root, threshold: .99 })
    const size = new ResizeObserver(() => {
      if (width === root.clientWidth && height === root.clientHeight) return
      width = root.clientWidth
      height = root.clientHeight
      if (reading && width && height) reveal('instant')
    })
    visibility.observe(text)
    size.observe(root)
    return () => {
      size.disconnect()
      visibility.disconnect()
    }
  }, [item])

  function go(part: Part | 'inicio') {
    const root = page.current
    const target = part === 'inicio' ? root : root?.querySelector<HTMLElement>('[data-preview-section="' + part + '"]')
    if (!root || !target) return
    target.focus({ preventScroll: true })
    const top = target === root ? 0 : root.scrollTop + target.getBoundingClientRect().top - root.getBoundingClientRect().top
    root.scrollTo({ top, behavior: motion ? 'smooth' : 'instant' })
  }

  function picture(index: number, eager = false) {
    return <img src={'/media/studio/' + segment + '-' + (index + 1) + '.webp'}
      alt={index === 0 ? copy.cover : items[index - 1][1]} loading={eager ? 'eager' : 'lazy'} decoding="async"/>
  }

  const cover = <figure className="sp-cover">
    <div className="sp-slide" key={segment + slide}>{picture(slide, true)}</div>
    <div className="sp-turn">
      <button aria-label="Imagem anterior da prévia" onClick={() => setSlide((slide + 3) % 4)}><ChevronLeft/></button>
      <span aria-live="polite">{number(slide)} / 04</span>
      <button aria-label="Próxima imagem da prévia" onClick={() => setSlide((slide + 1) % 4)}><ChevronRight/></button>
    </div>
  </figure>

  return <div ref={page} tabIndex={0} role="region" aria-label="Prévia interativa do site" className="sp-site"
    data-preview="" data-scroll-root="" data-type={type} data-palette={config.palette}
    data-scheme={config.theme} data-font={config.font} data-device={device} data-segment={segment}
    data-style={config.style} data-motion-level={motion ? config.motion : 'off'}>
    <div className="sp-paper">
      <div className="sp-mast">
        <div className="sp-brand"><Mark aria-hidden="true"/>{brand.trim() || presets[segment].brand}</div>
        {visible.length > 0 && <nav aria-label="Seções da prévia">{visible.map(part =>
          <button key={part} onClick={() => go(part)}>{options.sections[part]}</button>
        )}</nav>}
      </div>

      <div className="sp-lead" key={type + segment}>
        <div className="sp-copy">
          <p className="sp-kicker">{copy.label}</p>
          <h3>{headline}</h3>
          {destination && type !== 'catalogo' && <button className="sp-cta" onClick={() => go(destination)}>
            {destination === 'apresentacao' ? 'Conheça a história' : options.sections[destination]}
            {type === 'portfolio' ? <ArrowDown/> : <ArrowRight/>}
          </button>}
        </div>
        {type === 'catalogo' ? <div className="sp-products">
          {items.map(([name, , description], index) => <Fragment key={name}>
            <button aria-pressed={item === index} aria-expanded={item === index}
              onClick={() => setItem(item === index ? null : index)}>
              <span>{picture(index + 1, true)}</span>
              <strong>{name}</strong><Plus aria-hidden="true"/>
            </button>
            {item === index && <p ref={detail} role="status"><strong>{name}</strong> — {description}</p>}
          </Fragment>)}
        </div> : cover}
      </div>

      {sections.apresentacao && <div className="sp-block sp-about" data-preview-section="apresentacao" tabIndex={-1}>
        <h4>{copy.intro}</h4><p>{copy.story}</p>
      </div>}

      {sections.servicos && <div className="sp-block sp-services" data-preview-section="servicos" tabIndex={-1}>
        <h4>{copy.services}</h4>
        <div>{items.map(([name, , detail], index) => <details key={name}>
          <summary><span>{number(index)}</span>{name}<Plus aria-hidden="true"/></summary>
          <p>{detail}</p>
        </details>)}</div>
      </div>}

      {sections.galeria && <div className="sp-block sp-gallery" data-preview-section="galeria" tabIndex={-1}>
        <h4>{copy.gallery}</h4>
        <div>{items.map(([name], index) => <figure key={name}>
          <div data-reveal-image="">{picture(index + 1)}</div>
          <figcaption>{number(index)} · {name}</figcaption>
        </figure>)}</div>
      </div>}

      {sections.contato && <div className="sp-block sp-contact" data-preview-section="contato" tabIndex={-1}>
        <h4>Gostou deste estilo?</h4>
        <button className="sp-cta" onClick={onContact}>Falar com Erick <ArrowUpRight/></button>
      </div>}
      <div className="sp-foot"><span>Site de demonstração</span><button onClick={() => go('inicio')}>Início <ArrowUp/></button></div>
    </div>
  </div>
}
