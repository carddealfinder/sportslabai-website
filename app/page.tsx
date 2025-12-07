export default function Home() {
  return (
    <main className="min-h-screen bg-[#001A33] text-white flex flex-col items-center justify-center px-6 py-16">
      
      {/* LOGO PLACEHOLDER */}
      <h1 className="text-4xl font-bold mb-2 text-center">SportsLab AI</h1>
      <h2 className="text-xl text-gray-300 mb-8 text-center">
        AI Tools That Level the Playing Field.
      </h2>

      {/* SUBTEXT */}
      <p className="text-center max-w-xl text-gray-300 mb-6">
        SportsLab AI gives everyday fans the power of pro-level analytics — 
        in betting, fantasy, and sports cards.
      </p>

      {/* EMAIL SIGNUP FORM */}
      <form className="flex flex-col sm:flex-row gap-3 mb-10 w-full max-w-md">
        <input
          type="email"
          placeholder="Enter your email"
          className="
            w-full px-4 py-3 
            rounded-lg 
            bg-gray-100 text-black 
            outline-none
            shadow-sm
            focus:ring-2 focus:ring-blue-400 
            focus:shadow-lg
            transition
          "
        />
        <button
          type="submit"
          className="
            bg-[#00ADEF] 
            hover:bg-[#008BC0] 
            px-6 py-3 
            rounded-lg 
            font-semibold
            shadow-md
            hover:shadow-xl
            transition
          "
        >
          Notify Me
        </button>
      </form>

      {/* FEATURES */}
      <div className="text-left max-w-md text-gray-300 space-y-2 mb-12">
        <p>• Daily AI-driven prop predictions</p>
        <p>• Smart parlay builder</p>
        <p>• Fantasy start/sit insights</p>
        <p>• Sports card deal alerts</p>
        <p>• Accuracy tracking & trend analysis</p>
      </div>

      {/* FOOTER */}
      <footer className="text-gray-500 text-sm mt-10">
        © 2025 SportsLab AI — All rights reserved.
      </footer>
    </main>
  );
}
