import { Download } from "lucide-react";
import React from "react";
import hero from "../assets/Ankit.jpg";

const HeroSection = () => {
  return (
    <section className="relative w-full overflow-hidden" data-aos="zoom-in-up">
      <div className="absolute top-0 inset-x-0 h-64 flex items-start pointer-events-none">
        <div className="h-24 w-2/3 bg-linear-to-br from-[#0c7fac] opacity-20 blur-3xl"></div>
        <div className="h-20 w-3/4 bg-linear-to-r from-[#289eff] opacity-20 blur-3xl"></div>
      </div>

      <div className="w-full px-5 sm:px-8 md:px-12 lg:px-8 max-w-7xl mx-auto relative pt-24">
        <div className="grid lg:grid-cols-2 gap-10 xl:gap-14 items-center max-w-2xl md:max-w-3xl lg:max-w-none mx-auto">
          <div className="lg:py-6">
            <div className="text-center lg:text-left">
              <h1 className="pt-4 text-white font-bold text-4xl md:text-5xl lg:text-6xl">
                Hi, I'm{" "}
                <span className="text-transparent bg-clip-text bg-linear-to-r from-primary to-cyan-200">
                  Ankit Pal
                </span>
              </h1>
            </div>

            <p className="text-gray-300 mt-6 text-center lg:text-left">
              Hi! I'm a passionate MERN Stack Developer with experience in
              building responsive and interactive websites using HTML, CSS,
              JavaScript, React.js,Next.js MongoDb, Nodejs and UI/UX . I love
              creating clean and user-friendly interfaces, and I’m constantly
              exploring new tools and technologies to improve my skills..
            </p>

            <div className="flex items-center gap-3 pt-9 flex-col sm:flex-row sm:w-max lg:mx-0">
              <button
                onClick={() => {
                  document
                    .getElementById("contact")
                    ?.scrollIntoView({ behavior: "smooth" });
                }}
                className="px-6 md:px-7 py-3 rounded-full relative group w-full sm:w-max flex justify-center"
              >
                <span className="absolute inset-0 rounded-full group-hover:scale-105 transition-all ease-in-out bg-primary border-2 border-transparent"></span>
                <span className="relative flex items-center justify-center text-white">
                  Hire Me
                </span>
              </button>

              <button className="border border-cyan-400 px-6 md:px-7 py-3 rounded-full group w-full sm:w-max flex justify-center">
                <div className="hover:scale-105 transition-all ease-in-out flex justify-center items-center relative">
                  <Download size={18} className="text-primary" />
                  <a
                    href="/Ankit_Pal_Resume__Copy1.pdf"
                    download="resume.pdf"
                    className="pl-2 text-primary"
                  >
                    Download resume
                  </a>
                </div>
              </button>
            </div>
          </div>

          <div className="relative flex justify-center lg:justify-end">
            <div className="absolute z-0 top-1/2 -translate-y-1/2 w-5/6 right-0 h-[80%] bg-linear-to-r from-[#0c64ac] to-primary opacity-25 blur-3xl"></div>

            <div className="relative z-10 p-2 border border-cyan-500 shadow-lg rounded-[30%_70%_70%_30%/30%_30%_70%_70%] max-w-sm md:max-w-md lg:max-w-lg">
              <img
                src={hero}
                alt="Hero pic"
                className="w-full h-auto object-cover rounded-[30%_70%_70%_30%/30%_30%_70%_70%]"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
