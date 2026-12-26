import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="text-sm uppercase tracking-[.14em] text-lilac">404</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-[-0.04em]">This frame got cut.</h1>
        <Link href="/" className="btn btn-primary mt-8 px-6 py-3.5">Back home</Link>
      </div>
    </main>
  )
}
