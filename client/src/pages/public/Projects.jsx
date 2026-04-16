import { projects } from "../../data/mockData";

function Projects() {
  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-2 gap-6">
      {projects.map((p) => (
        <div key={p.id} className="bg-gray-800 p-5 rounded-xl">
          <h2 className="text-xl font-bold">{p.title}</h2>
          <p className="text-gray-400">{p.description}</p>
        </div>
      ))}
    </div>
  );
}

export default Projects;