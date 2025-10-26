import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {

    return (
        <section id="projects" className="min-h-screen flex items-center justify-center py-20">
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 
                    bg-clip-text text-transparent text-center"> 
                    Featured Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Project 1 */}
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
                        hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2 text-left"> 
                                Implementation of a Cloud-based Automated Attendance System in 
                                Ateneo de Naga University Utilizing Near-Field Communication Technology | Thesis Project
                            </h3>
                            <p className="text-left text-gray-400 mb-4">
                                Designed and implemented a cloud-based system using NFC technology for student 
                                attendance tracking and monitoring. 
                            </p>
                            <div>
                                {["Python", "MySQL", "Django", "AWS", "Raspberry Pi"].map((tech, key) => (
                                    <span key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                                        hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/* <div className="flex justify-between items-center">
                                <a href="" 
                                className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                            </div> */}
                        </div>

                        {/* Project 2 */}
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
                        hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2 text-left"> 
                                Emerson x Data Analytics PH National Data Challenge 2025 | Dashboarding Competition (Participant)
                            </h3>
                            <p className="text-left text-gray-400 mb-4">
                                Created an interactive Power BI dashboard analyzing real-world manufacturing production 
                                data and identified key causes of production downtime.  
                            </p>
                            <div className="flex flex-wrap ap-2 mb-4">
                                {["PowerBI", "Excel", "DAX"].map((tech, key) => (
                                    <span key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                                        hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a href="https://github.com/Adrian-Rebz/National_Data_Challenge_2025" 
                                className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                            </div>
                        </div>
                        
                        {/* Project 3 */}
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
                        hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2 text-left"> 
                                Exploratory Data Analysis of Students' Mental Health using SQL | Exploratory Data Analysis Project 
                            </h3>
                            <p className="text-left text-gray-400 mb-4">
                                Explored how international students' length of stay correlates with average PHQ-9, SCS, and 
                                ASISS diagnostic scores by querying and aggregating a dataset of student responses using PostgreSQL. 
                            </p>
                            <div className="flex flex-wrap ap-2 mb-4">
                                {["PostgreSQL", "Data Camp"].map((tech, key) => (
                                    <span key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                                        hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a href="https://app.datacamp.com/learn/projects/analyzing_students_mental_health/guided/SQL" 
                                className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                            </div>
                        </div>

                        {/* Project 4 */}
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
                        hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2 text-left"> 
                                Exploring London's Travel network | DB Query Project using Snowflake 
                            </h3>
                            <p className="text-left text-gray-400 mb-4">
                                Analyzed the data from "Transport for 
                                London", and gathering insights to fulfill project requirements using SnowflakeSQL.  
                            </p>
                            <div className="flex flex-wrap ap-2 mb-4">
                                {["SnowflakeSQL", "Data Camp"].map((tech, key) => (
                                    <span key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                                        hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a href="https://app.datacamp.com/learn/projects/exploring_londons_travel_network/guided/Snowflake" 
                                className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                            </div>
                        </div>

                        {/* Project 5 */}
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
                        hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2 text-left"> 
                                Sample Third-person Combat Game using Unreal Engine 5 | Guided Game Creation Project 
                            </h3>
                            <p className="text-left text-gray-400 mb-4">
                            Made a third-person combat game using Unreal Engine 5 through a guided video tutorial.  
                            Highlights sample core game mechanics and elements such as interactive player control, 
                            a simple enemy AI, interactable and collectible objects, and in-game UI. Added additional 
                            features and mechanics: simple player inventory system, item stacking, item 
                            pick-up and dropping, player and enemy health bars, simple combat and damage mechanics. 
                            </p>
                            <div className="flex flex-wrap ap-2 mb-4">
                                {["Unreal Engine 5"].map((tech, key) => (
                                    <span key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                                        hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a href="https://github.com/Adrian-Rebz/sample-game-project" 
                                className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                            </div>
                        </div>

                        {/* Project 6 */}
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 
                        hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2 text-left"> 
                                Personal Portfolio Website | Simple React.js Project 
                            </h3>
                            <p className="text-left text-gray-400 mb-4">
                            Made a personalized portfolio website using React.js, TailwindCSS and Vite. 
                            </p>
                            <div className="flex flex-wrap ap-2 mb-4">
                                {["React.js", "TailwindCSS", "Vite"].map((tech, key) => (
                                    <span key={key}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm 
                                        hover:bg-blue-500/20 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a href="#home" 
                                className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                            </div>
                        </div>       
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};