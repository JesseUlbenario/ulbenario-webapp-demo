import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Navigation Menu */}
      <nav className="bg-white shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-indigo-600">TailwindDemo</h1>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#buttons" className="text-gray-700 hover:text-indigo-600 transition">Buttons</a>
              <a href="#colors" className="text-gray-700 hover:text-indigo-600 transition">Colors</a>
              <a href="#layouts" className="text-gray-700 hover:text-indigo-600 transition">Layouts</a>
              <a href="#text" className="text-gray-700 hover:text-indigo-600 transition">Typography</a>
            </div>
            <button className="md:hidden">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
            How to use Tailwind CSS
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            A simple tutorial for using Tailwind CSS to create web app.
          </p>
        </div>

        {/* First Step */}
        <section id="FirstStep" className="mb-16">
          <h1 className="text-xl md:text-3xl lg:text-5xl font-bold drop-shadow-lg">
            First Step: Installing
          </h1>
          <p className="italic text-gray-700">1.0 Create a new directory for your project and navigate it to your terminal.</p>
          <p className="italic text-gray-700">1.1 Initialize it using nmp from Node.js. You can also use yarn.</p>
          <p className="italic text-gray-700">1.2 Then install Tailwind CSS with its dependencies using the same process through npm.</p>
        </section>

        {/* Step 2 */}
        <section id="colors" className="mb-16">
          
          <h1 className="text-xl md:text-3xl lg:text-5xl font-bold drop-shadow-lg">
            Second Step: Configuring
          </h1>
          <p className="italic text-gray-700">2.0 Generate its configure files using <span className="font-bold text-gray-700">npx tailwindcss init -p</span>.</p>
          <p className="italic text-gray-700">2.1 You can open the file to explore options and styles for your project.</p>
        </section>

        {/* Step 3*/}
        <section id="text" className="mb-16 flex gap-4 ">
          <div className="w-32 h-32 bg-white shadow">
            <h1 className="text-xl md:text-3xl lg:text-5xl font-bold drop-shadow-lg">
              Third Step: Creating
            </h1>
            <p className="italic text-gray-700">3.0 Simply link Tailwind to your project with.</p>
            <p className="italic text-gray-700">href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.15/dist/tailwind.min.css" rel="stylesheet"</p>
          </div>
          <div className="text-center bg-purple shadow">
            <h1 className="font-bold">4</h1>
          </div>
          
        </section>

        {/* Step 4 */}
        <section id="layouts" className="mb-16 flex gap-4">
          <div className="text-center font-bold">
            <h1 className="text-xl md:text-3xl lg:text-5xl font-bold drop-shadow-lg">
            Congratulations
            </h1>
            <p className="italic text-gray-700">All there is to do now is to explore!</p>
            <p className="italic text-gray-700">Tailwind ranges from </p>
          </div>
          
        </section>
      </div>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-lg">Built with Next.js and Tailwind CSS</p>
          <p className="text-sm text-gray-400 mt-2">A beginner-friendly tutorial project</p>
        </div>
      </footer>
    </div>
  );
}