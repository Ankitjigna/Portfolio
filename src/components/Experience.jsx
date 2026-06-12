import React from "react";
import { SiNextdotjs } from "react-icons/si";
import {
  Layout,
  Code2,
  Database,
  Globe,
  Server,
  GitBranch,
  Monitor,
  Smartphone,
  Cpu,
  Calendar,
} from "lucide-react";

const Experience = () => {
  const skills = [
    {
      id: 1,
      name: "HTML & CSS",
      width: "95%",
      icon: Layout,
    },
    {
      id: 2,
      name: "JavaScript",
      width: "90%",
      icon: Code2,
    },
    {
      id: 3,
      name: "React JS",
      width: "88%",
      icon: Monitor,
    },
    {
      id: 4,
      name: "Node JS",
      width: "82%",
      icon: Server,
    },
    {
      id: 5,
      name: "MongoDB",
      width: "80%",
      icon: Database,
    },
    {
      id: 6,
      name: "Tailwind CSS",
      width: "92%",
      icon: Globe,
    },
    {
      id: 7,
      name: "Git & GitHub",
      width: "85%",
      icon: GitBranch,
    },
    {
      id: 8,
      name: "Responsive Design",
      width: "90%",
      icon: Smartphone,
    },

    {
      id: 10,
      name: "REST APIs",
      width: "84%",
      icon: Cpu,
    },
    {
    id: 11,
    name: "Next.js",
    width: "70%",
    icon: SiNextdotjs,
  },
  ];

  const experiences = [
    {
      id: 1,
      role: "MERN Stack Developer Intern",
      company: "Mindcom Consulting Pvt. Ltd.",
      location: "Bangalore",
      duration: "July 2024 – October 2024",
    },
  
  ];

  return (
    <section
      className="text-white py-20 relative overflow-hidden bg-[#0f172a]"
      id="skills"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Skills Section */}
          <div data-aos="fade-right">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-12">
              Technical <span className="text-cyan-400">Skills</span>
            </h2>

            <div className="space-y-8">
              {skills.map((skill) => {
                const SkillIcon = skill.icon;

                return (
                  <div key={skill.id} className="group">
                    {/* Top Row */}
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        {/* Icon */}
                        <div
                          className="
                            p-2 
                            bg-[#111a3e]
                            rounded-lg
                            group-hover:bg-cyan-500
                            transition-all
                            duration-300
                          "
                        >
                          <SkillIcon
                            size={20}
                            className="text-cyan-400 group-hover:text-white"
                          />
                        </div>

                        {/* Skill Name */}
                        <span className="font-medium tracking-wide">
                          {skill.name}
                        </span>
                      </div>

                      {/* Percentage */}
                      <span className="font-bold text-cyan-400">
                        {skill.width}
                      </span>
                    </div>

                    {/* Progress Bar */}
                    <div className="h-3 w-full bg-[#1e293b] rounded-full overflow-hidden">
                      <div
                        className="
                          h-full
                          rounded-full
                          bg-linear-to-r
                          from-cyan-500
                          to-blue-500
                          transition-all
                          duration-700
                          shadow-[0_0_15px_rgba(6,182,212,0.7)]
                        "
                        style={{ width: skill.width }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Experience Section */}
          <div data-aos="fade-left">
            <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-12">
              Work <span className="text-cyan-400">Experience</span>
            </h2>

            <div className="space-y-8">
              {experiences.map((exp) => (
                <div
                  key={exp.id}
                  className="
                    bg-[#111827]
                    border
                    border-cyan-500/20
                    rounded-2xl
                    p-6
                    hover:border-cyan-400
                    transition-all
                    duration-300
                    hover:shadow-[0_0_25px_rgba(34,211,238,0.2)]
                  "
                >
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {exp.role}
                  </h3>

                  <p className="text-cyan-400 text-lg font-medium mb-1">
                    {exp.company}
                  </p>

                   <p className="flex items-center gap-1.5 text-gray-400">
                    {exp.location}
                  </p>

                  <p className="flex items-center gap-1.5 text-gray-400">
                    <Calendar size={14} className="text-primary" />
                    {exp.duration}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
