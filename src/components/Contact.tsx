import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, ArrowUpRight, Clipboard, Mail } from 'lucide-react'
import { Github, Linkedin, Whatsapp } from './BrandIcons'
import { profile } from '../data/site'
import { copyText } from '../lib/browser'

type Draft = { subject: string; body: string }

export function Contact({ brief }: { brief?: { message: string } }) {
  const subject = useRef<HTMLInputElement>(null)
  const message = useRef<HTMLTextAreaElement>(null)
  const [interactive, setInteractive] = useState(false)
  const [draft, setDraft] = useState<Draft>()
  const [feedback, setFeedback] = useState('')
  const [manual, setManual] = useState(false)
  const text = draft ? draft.subject + '\n\n' + draft.body : ''

  useEffect(() => setInteractive(true), [])

  useEffect(() => {
    if (!brief || !subject.current || !message.current) return
    resetDraft()
    subject.current.value = 'Meu site no Estúdio Digital'
    message.current.value = brief.message
    setFeedback('Briefing preenchido. Inclua seu nome e revise a mensagem antes de prepará-la.')
  }, [brief])

  function resetDraft() {
    setDraft(undefined)
    setFeedback('')
    setManual(false)
  }

  function prepare(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const fields = new FormData(event.currentTarget)
    const name = String(fields.get('name')).trim()
    const subject = String(fields.get('subject')).trim()
    const message = String(fields.get('message')).trim()
    if (!name || !subject || message.length < 10) {
      setFeedback('Preencha o nome, o assunto e uma mensagem de pelo menos 10 caracteres.')
      return
    }
    setDraft({ subject, body: message + '\n\n' + name })
    setFeedback('Rascunho pronto. Abra o WhatsApp com o texto preenchido ou copie a mensagem para o LinkedIn.')
  }

  async function copy(value: string, label: string) {
    try { await copyText(value); setFeedback(label) }
    catch {
      if (value === text) setManual(true)
      setFeedback('A cópia automática está indisponível. Selecione e copie o texto.')
    }
  }

  return <section className="contact-section" id="contato" aria-labelledby="contact-title">
    <div className="shell contact-grid">
      <div data-reveal>
        <h2 className="section-title" id="contact-title">Contato<span className="accent" aria-hidden="true">.</span></h2>
        <p className="contact-intro">Quer trabalhar comigo ou conversar sobre um projeto? Me conte o que você tem em mente.</p>
        <div className="contact-links">
          <a href={profile.whatsapp} target="_blank" rel="noreferrer"><Whatsapp size={20}/> WhatsApp <ArrowUpRight size={16}/></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={19}/> LinkedIn <ArrowUpRight size={16}/></a>
          <a href={profile.github} target="_blank" rel="noreferrer"><Github size={19}/> GitHub <ArrowUpRight size={16}/></a>
          {profile.email && <div className="contact-email">
            <a href={'mailto:' + profile.email}><Mail size={19}/> {profile.email}</a>
            <button className="text-link" onClick={() => void copy(profile.email, 'Endereço copiado.')}><Clipboard size={16}/> Copiar e-mail</button>
          </div>}
        </div>
      </div>
      <div data-reveal className="contact-form">
        <form onSubmit={prepare} onChange={resetDraft} aria-describedby="draft-info">
          <fieldset disabled={!interactive}>
            <div className="form-row">
              <label>Seu nome<input name="name" autoComplete="name" required maxLength={80}/></label>
              <label>Assunto<input ref={subject} name="subject" required maxLength={120}/></label>
            </div>
            <label>Mensagem<textarea ref={message} name="message" rows={brief ? 8 : 4} required minLength={10} maxLength={1800} placeholder="Escreva pelo menos 10 caracteres."/></label>
            <button type="submit" className="button primary">Preparar mensagem <ArrowRight size={18}/></button>
          </fieldset>
        </form>
        <p className="form-status" id="draft-info" role="status">{feedback || 'O rascunho fica no navegador. Você escolhe onde enviar a mensagem.'}</p>
        {draft && <div className="draft">
          <a className="button secondary" href={profile.whatsapp + '?text=' + encodeURIComponent(text)} target="_blank" rel="noreferrer"><Whatsapp size={17}/> Abrir WhatsApp</a>
          <button className="button secondary" onClick={() => void copy(text, 'Rascunho copiado. Cole na conversa para enviá-lo.')}><Clipboard size={16}/> Copiar mensagem</button>
          <a className="button secondary" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16}/> Abrir LinkedIn</a>
          {profile.email && <a className="button secondary" href={'mailto:' + profile.email + '?subject=' + encodeURIComponent(draft.subject) + '&body=' + encodeURIComponent(draft.body)}><Mail size={16}/> Abrir aplicativo de e-mail</a>}
          {manual && <label>Rascunho para copiar<textarea readOnly rows={5} value={text} onFocus={event => event.target.select()}/></label>}
        </div>}
      </div>
    </div>
  </section>
}
