export default function Landing({ onEnter }: { onEnter: () => void }) {
  return (
    <main className="grid min-h-screen place-items-center bg-black px-6 py-10 text-white">
      <h1 className="sr-only">Alisher Rattar, Frontend and Hybrid Mobile Developer</h1>
      <div className="w-full max-w-4xl text-center">
        <img src="/images/landing.gif" alt="A code editor on a dark desk setup showing the line const user equals programmeralisher" className="w-full border border-white/20" />
        <button onClick={onEnter} className="mt-10 bg-peach px-8 py-3 text-lg font-bold text-black transition-colors hover:bg-white">
          Explore portfolio
        </button>
      </div>
    </main>
  )
}
