const skills = [
    "JavaScript",
    "TypeScript",
    "React.js",
    "Next.js",
    "Tailwind CSS",
    "Node.js",
    "Git"
];

export default function Skills(){
    return(
        <section id="skills" className="px-10 py-20 text-center">
            <h2 className="text-3xl font-bold mb-10">Skills</h2>

            <div className="flex flex-wrap justify-center gap-4">
                {skills.map((skill,index)=>(
                    <span key={index} className="px-4 py-2 border border-gray-500 rounded-full hover:bg-white hover:text-black transition">
                        {skill}
                    </span>
                ))}
            </div>
        </section>
    )
}