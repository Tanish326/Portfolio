import React from "react";

const Projects = () => {
  return (
    <div className="bg-black min-h-screen p-10 text-white">
      
      <h2 className="text-4xl font-bold text-emerald-600 mb-10">
        Projects
      </h2>


      <div className="flex gap-8">


        <div className="border-2 border-emerald-400 rounded-xl p-6 w-80">

          <h3 className="text-xl font-bold">
            ENTERPRISE CRM MANAGEMENT
          </h3>

          <h5 className="mt-4 text-gray-300">
            Tech Stack Used:
          </h5>


          <ul className="list-disc ml-5 text-emerald-600">

            <li>React.js</li>
            <li>TailwindCSS</li>
            <li>Node.js</li>
            <li>MongoDB</li>

          </ul>

        </div>



        <div className="border-2 border-emerald-400 rounded-xl p-6 w-80">

          <h3 className="text-xl font-bold">
            Personal Portfolio
          </h3>

          <h5 className="mt-4 text-gray-300">
            Tech Stack Used:
          </h5>

          <ul className="list-disc ml-5 text-emerald-600">

            <li>React.js</li>
            <li>TailwindCSS</li>

          </ul>
          
        </div>
        

      </div>

    </div>
  );
};

export default Projects;