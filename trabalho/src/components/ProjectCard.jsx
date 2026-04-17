import { Store, MonitorDot, Briefcase, Leaf, Coffee } from 'lucide-react';

const iconMap = {
  'store': Store,
  'monitor-dot': MonitorDot,
  'briefcase': Briefcase,
  'leaf': Leaf,
  'coffee': Coffee
};

export function ProjectCard({ project }) {
  const IconComponent = iconMap[project.icon] || Briefcase;

  return (
    <article className="card-projeto">
      <div className="card-icon">
        {/* Renderiza o componente SVG com lucide-react */}
        <IconComponent size={24} strokeWidth={1.5} />
      </div>
      <div>
        <span className="card-type">{project.type}</span>
        <h3 className="card-title">{project.title}</h3>
      </div>
      <div className="card-institution">{project.institution}</div>
      <p className="card-description">{project.description}</p>
    </article>
  )
}
