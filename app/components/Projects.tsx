type Project = {
    title : string;
    description : string
};

const projects: Project[] = [
    {
        title : "AI Caption Generator",
        description : "Generate captions for Insatgram posts using AI. "
    },
    {
        title : "Blog Platform",
        description : "Full-stack blog application with authentication."
    },
    {
        title : "Productivity Dashboard",
        description : "Track tasks and productivity with charts."
    }
];

export default function Project(){
    return(
        <section id="projects" className="px-10 py-20">
            <h2 className="text-3xl font-bold text-center mb-12">Projects</h2>
            
            <div className="grid md:grid-cols-3 gap-8">
                {projects.map((project, index)=>(
                    <div key={index} className="border rounded-xl p-6 shadow hover:shadow-xl hover:-translate-y-2 transition duration-300">
                        <h3 className="text-xl font-semibold mb-4">{project.title}</h3>
                        <p className="text-gray-600 mb-4">
                            {project.description}
                        </p>

                        <div className="flex gap-3">
                            <button className="px-4 py-2 bg-black text-white rounded">
                                GitHub
                            </button>

                            <button className="px-4 py-2 border rounded">Live Demo</button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}