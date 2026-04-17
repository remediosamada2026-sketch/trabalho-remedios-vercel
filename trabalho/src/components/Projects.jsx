import { trajetoriaProfissional } from '../data/trajectory'
import { ProjectCard } from './ProjectCard'

export function Projects() {
  return (
    <section id="projetos" className="section-projetos">
      <div className="container">
        <header className="section-header">
          <h2 className="section-title">Trajetória & Formação</h2>
          <p className="section-subtitle">
            Relação de atuações profissionais e vivências acadêmicas que definem meu desenvolvimento até aqui e suportam os meus próximos passos tecnológicos.
          </p>
        </header>

        <div className="grid-projetos">
          {trajetoriaProfissional.map(project => (
             <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
