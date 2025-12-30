import ProjectCard from '../../components/project/ProjectCard';

export default function ProjectsPage() {
  const sampleProjects = [
    { id: '1', name: 'Baby Sweater', progress: 25 },
    { id: '2', name: 'Scarf', progress: 50 },
  ];

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">My Projects</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {sampleProjects.map((project) => (
          <ProjectCard key={project.id} name={project.name} progress={project.progress} />
        ))}
      </div>
    </div>
  );
}
