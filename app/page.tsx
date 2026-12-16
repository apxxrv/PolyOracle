export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-6">
      <div className="z-10 max-w-5xl w-full items-center justify-center font-mono text-sm">
        <h1 className="text-4xl font-bold text-center mb-4">
          PolyOracle
        </h1>
        <p className="text-center text-xl">
          Prediction market research prototype
        </p>
        <p className="max-w-xl text-center">
          The analysis runs on the server. Large trades are estimated from market volume, not verified transactions.
        </p>
        <a className="mt-6 underline" href="https://github.com/apxxrv/PolyOracle">Explore the code and setup</a>
      </div>
    </main>
  );
}
