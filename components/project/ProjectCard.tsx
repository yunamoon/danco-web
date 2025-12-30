interface ProjectCardProps {
  name: string;
  progress: number;
}

export default function ProjectCard({ name, progress }: ProjectCardProps) {
  return (
    <div className="border p-4 rounded shadow">
      <h3 className="text-xl font-bold">{name}</h3>
      <div className="w-full bg-gray-200 h-4 rounded mt-2">
        <div className="bg-green-500 h-4 rounded" style={{ width: `${progress}%` }} />
      </div>
      <p className="text-sm mt-1">{progress}% 완료</p>
    </div>
  );
}
