import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export function NotFound() {
  return <main id="conteudo" className="not-found shell">
    <p className="error-code" aria-hidden="true">404</p>
    <div>
      <h1>Página não encontrada</h1>
      <p>O endereço pode ter mudado. Os projetos continuam disponíveis na página inicial.</p>
      <Link className="button primary" to="/"><ArrowLeft size={18}/> Voltar ao início</Link>
    </div>
  </main>
}
