import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen p-5">
      {/* Background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-fuchsia-500/10 rounded-full blur-3xl" />
      </div>
      
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold mb-1">How to apply TailwindCSS</h1>
            <p className="text-zinc-400 text-sm">Tailwind CSS Playground</p>
            <p className="text-zinc-400 text-sm">By Jesse Ulbenario A222</p>
          </div>
        </div>

        {/* Why use Tailwind */}
        <section className="grid grid-cols-1 grid-cols-[1fr_2fr] gap-4 p-4">

        <h1 className="text-2xl font-bold ">
          What is TailWind?
        </h1>
        <div className="h-auto flex bg-white rounded-md">
          <p className="text-black p-4 text-1xl">Tailwind CSS is a utility-first CSS framework designed to help developers build modern, responsive websites directly within their HTML.</p>
        </div>
        <h1 className="text-2xl font-bold mb-1">
          Why use it?
        </h1>
        <div className="h-auto flex bg-white rounded-md">
          <ul className="text-black ml-8 m-4 text-1xl list-disc">
            <li>Develop Speed and Efficiency</li>
            <li>Avoid CSS Bloat and Specificity Issues</li>
            <li>Inherent Responsiveness</li>
            <li>Reusability with Code</li>
          </ul>
        </div>
        </section>
        
        {/* Steps for installing TailWindCSS */}
        <section className="space-y-6 p-4">
          <section className="flex flex-col item-start md:flex-row md:items-center gaap-4">
            <div className="w-32 h-32 flex bg-white rounded-full opacity-75 items-center justify-center">
              <h1 className="text-6xl text-black font-extrabold ">1</h1>
            </div>
            <div className="p-4">
              <h1 className="text-3xl underline font-bold uppercase color bg-gradient-to-r from-violet-400">Installing</h1>
              <p className="text-xs font-light">1.0 Create a new directory for your project and navigate it to your terminal.</p>
              <p className="text-xs font-light">1.1 Initialize it using nmp from Node.js. You can also use yarn.</p>
              <p className="text-xs font-light">1.2 Then install Tailwind CSS with its dependencies using the same process through npm.</p>
            </div>
          </section>

          <section className="flex flex-col item-start md:flex-row md:items-center gaap-4">
          <div className="w-32 h-32 flex bg-white rounded-full opacity-75 items-center justify-center">
            <h1 className="text-6xl text-black font-extrabold ">2</h1>
          </div>
          <div className="p-4">
             <h1 className="text-3xl underline font-bold uppercase bg-gradient-to-r from-violet-400">Configuring</h1>
             <p className="text-xs font-light">2.0 Generate its configure files using <span className="font-bold text-lightgrey-700">npx tailwindcss init -p</span>.</p>
             <p className="text-xs font-light">2.1 You can open the file to explore options and styles for your project.  </p>
          </div>
        </section>

        <section className="flex flex-col item-start md:flex-row md:items-center gaap-4">
          <div className="w-32 h-32 flex bg-white rounded-full opacity-75 items-center justify-center">
            <h1 className="text-6xl text-black font-extrabold ">3</h1>
          </div>
          <div className="p-4">
             <h1 className="text-3xl underline font-bold uppercase bg-gradient-to-r from-violet-400">Creating</h1>
             <p className="text-xs font-light">3.0 Simply link Tailwind to your project with.</p>
             <p className="text-xs font-light">href="https://cdn.jsdelivr.net/npm/tailwindcss@2.2.15/dist/tailwind.min.css" rel="stylesheet"</p>
          </div>
        </section>
        </section>

        <section>
          <h2 className="flex items-center justify-center text-3xl font-bold">
            Congratulations!
          </h2>
   
        <p className="flex items-center justify-center text-xs">You've just set up your TailWind</p>
        </section>

        {/* Conclusion */}
        <section className="m-4">
        <h1 className="text-2xl font-bold mb-1">
          Conclusion
        </h1>
        <p>
          As traditional CSS becomes hard to maintain,
          Tailwind is a great tool for building quick and easy user interfaces.
          It uses no custom class naming, meaning you only need to design the component instead of creating a name for them.
          Furthermore, you would be free of installing hundreds of CSS components you won't really use.
        </p>
        <p>
          Tailwind is a more efficient way to design that saves time and space for both yourself and your computer.
        </p>
        </section>

        {/* Tools to use */}
        <section className="mx-8 m-4">
        <h1 className="text-2xl font-bold mb-1">
          General online tools to help you get started with Tailwind.
        </h1>
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
          <h2 className="font-bold text-2xl">Playcode.io</h2>
          <p className="text-xs italic">Supports React through a template but its less robust for handling complex configuratoins.</p>
          </div>

          <div className="md:w-1/3">
            <h2 className="font-bold text-2xl">
              CodePen.io
            </h2>
            <p className="text-xs italic">It supports React but better for smaller, more isolated components without needing a full file structure or advance routing.</p>
          </div>

          <div className="md:w-1/3">
            <h2 className="font-bold text-2xl">
              Tailwind Play
            </h2>
            <p className="text-xs italic">The official playground for tailwind. But, it limits to pure Tailwind and HTML.</p>
          </div>
        </div>
        </section>

        <p className="text-center text-zinc-600 text-xs mt-8">
          Built with React & Tailwind CSS
        </p>
    </div>
    </div>
  );
}