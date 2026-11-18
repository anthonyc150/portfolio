const projects = [
    {title: "Project One", description: "test description", skills: ["Next.js", "typescript", "Tailwind CSS"]},
    {title: "Project two", description: "test description", skills: ["Python", "Pandas", "NumPy"]}
]
export default function Project(){
    return(
        <div id = "projects">
            <div className = "section-container">
                <h1 className = "Font-semibold text-xl uppercase pb-2">Projects</h1>
                <div style = {{height: '2px', background: 'linear-gradient(to right, transparent 0%, #FF8400 15%, #FF8400 80%, transparent 100%)', marginBottom: '1rem'}}>
                </div>

                <div className = "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {projects.map((project) => (
                        <div key = {project.title} className = "flex flex-col rounded-xl border border-gray-400 shadow-sm p-6 min-h-80">
                            <h2 className = "font-semibold text-lg">
                                {project.title}
                            </h2>
                            <p className = "pt-2 text-base">
                                {project.description}
                            </p>
                            <div className = "flex flex-wrap gap-2 pt-4 mt-auto">
                                {project.skills.map((skill) => (
                                    <span key = {skill} className = "px-3 py-1 rounded-full border border-gray-400 text-sm font-medium shadow-sm">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}