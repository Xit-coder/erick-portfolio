import { describe, expect, it } from 'vitest'
import { filterProjects, projects, projectPath } from '../src/data/projects'
import { pageMetadata } from '../src/data/seo'
import { matchesQuery } from '../src/lib/commands'

describe('dados do portfólio', () => {
  it('aplica os filtros em conjunto e permite limpar todos', () => {
    expect(filterProjects(projects, 'Full Stack', 'Java', 'Em desenvolvimento').map(item => item.slug)).toEqual(['verta'])
    expect(filterProjects(projects, 'Full Stack', 'React', 'Em desenvolvimento')).toEqual([])
    expect(filterProjects(projects, 'Full Stack', 'React', 'Em homologação').map(item => item.slug)).toEqual(['prumo'])
    expect(filterProjects(projects, '', '', '')).toEqual(projects)
  })
  it('gera títulos específicos e exclui páginas inválidas do índice', () => {
    expect(pageMetadata(projectPath('prumo')).title).toContain('Prumo')
    expect(pageMetadata(projectPath('codeatlas')).index).toBe(false)
    expect(pageMetadata('/projetos/ausente/').index).toBe(false)
    expect(pageMetadata('/').index).toBe(true)
  })
  it('mantém os estudos de caso distintos, sem links de fontes privadas', () => {
    expect(new Set(projects.map(item => item.slug)).size).toBe(6)
    expect(projects.find(item => item.slug === 'forja-dev')?.demo).toBe('https://forja-dev.erickhatano.workers.dev/')
    expect(projects.find(item => item.slug === 'linkflow')?.demo).toBe('https://linkflow-ecl.pages.dev')
    expect(projects.filter(item => item.repository).map(item => item.slug)).toEqual([])
    expect(projects.every(item => item.shots.length > 0)).toBe(true)
  })
  it('normaliza busca sem acentos', () => {
    expect(matchesQuery('verta stack', 'VÉRTA · Full Stack')).toBe(true)
  })
})
