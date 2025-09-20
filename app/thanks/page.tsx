'use client'
import { useEffect, useState } from 'react'
import { useSearchParams, useRouter } from 'next/navigation'
import Link from 'next/link'

export default function ThanksPage() {
  const sp = useSearchParams()
  const router = useRouter()
  const [state, setState] = useState<'loading' | 'ok' | 'fail'>('loading')
  const id = sp.get('id')
  const email = sp.get('email') || ''

  useEffect(() => {
    async function go() {
      if (!id) { setState('fail'); return }
      try {
        const res = await fetch(`/api/wompi/verify?id=${id}&email=${encodeURIComponent(email)}`, { cache:'no-store' })
        if (res.ok) setState('ok')
        else setState('fail')
      } catch {
        setState('fail')
      }
    }
    go()
  }, [id, email])

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-50 text-slate-900">
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        {state === 'loading' && <h1 className="text-2xl font-extrabold">Confirmando tu pago…</h1>}
        {state === 'ok' && (
          <div>
            <h1 className="text-3xl font-extrabold">¡Acceso activado! 🎉</h1>
            <p className="mt-3 text-slate-600">Ya puedes usar Platy con acceso vitalicio.</p>
            <Link href="/pro" className="mt-6 inline-flex rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white hover:bg-emerald-700">Ir a Platy Pro</Link>
          </div>
        )}
        {state === 'fail' && (
          <div>
            <h1 className="text-3xl font-extrabold">No pudimos confirmar el pago</h1>
            <p className="mt-3 text-slate-600">Si tu pago fue aprobado, escríbenos y lo activamos manualmente.</p>
            <Link href="/" className="mt-6 inline-flex rounded-xl border px-5 py-3">Volver</Link>
          </div>
        )}
      </div>
    </main>
  )
}
