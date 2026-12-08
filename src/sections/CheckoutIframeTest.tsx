import { useMemo, useState, type FormEvent } from 'react'

const CHECKOUT_BASE_URL = 'https://paymentdev.routepay.com/pay/'

function CheckoutIframeTest() {
  const initialReference = new URLSearchParams(window.location.search).get('reference') ?? ''
  const [reference, setReference] = useState(initialReference)
  const [includeTopup, setIncludeTopup] = useState(false)
  const [checkoutUrl, setCheckoutUrl] = useState('')
  const [frameLoaded, setFrameLoaded] = useState(false)
  const [error, setError] = useState('')

  const merchantOrigin = useMemo(() => window.location.origin, [])

  function startTest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setFrameLoaded(false)
    setError('')

    const trimmedReference = reference.trim()
    if (!/^[A-Za-z0-9_-]{8,128}$/.test(trimmedReference)) {
      setCheckoutUrl('')
      setError('Enter a transaction reference containing 8–128 letters, numbers, underscores, or hyphens.')
      return
    }

    const nextUrl = new URL(encodeURIComponent(trimmedReference), CHECKOUT_BASE_URL)
    if (includeTopup) nextUrl.searchParams.set('topup', 'true')
    setCheckoutUrl(nextUrl.href)
  }

  return (
    <main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="space-y-2">
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
            RoutePay development test
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Hosted checkout iframe
          </h1>
          <p className="max-w-2xl text-sm leading-6 text-slate-600">
            This page embeds the existing development checkout. It does not initialize or process a payment.
          </p>
        </header>

        <form onSubmit={startTest} className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:grid-cols-[1fr_auto] sm:items-end">
          <label className="block space-y-2">
            <span className="text-sm font-medium">Transaction reference</span>
            <input
              autoComplete="off"
              value={reference}
              onChange={(event) => setReference(event.target.value)}
              placeholder="Paste a reference from the existing backend flow"
              className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-slate-700 focus:ring-2 focus:ring-slate-200"
            />
          </label>
          <button type="submit" className="rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-700">
            Load checkout
          </button>
          <label className="flex items-center gap-2 text-sm text-slate-600 sm:col-span-2">
            <input
              type="checkbox"
              checked={includeTopup}
              onChange={(event) => setIncludeTopup(event.target.checked)}
              className="size-4 accent-slate-900"
            />
            Include legacy <code className="rounded bg-slate-100 px-1">topup=true</code> parameter
          </label>
          {error && <p role="alert" className="text-sm text-red-700 sm:col-span-2">{error}</p>}
        </form>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-slate-200 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="font-medium">Iframe preview</h2>
              <p className="text-xs text-slate-500">Merchant test origin: {merchantOrigin}</p>
            </div>
            <p aria-live="polite" className="text-sm text-slate-600">
              {!checkoutUrl ? 'Enter a reference to begin.' : frameLoaded ? 'The iframe document fired its load event. Check Network for the HTTP status.' : 'Loading checkout…'}
            </p>
          </div>
          {checkoutUrl ? (
            <iframe
              key={checkoutUrl}
              title="RoutePay development checkout"
              src={checkoutUrl}
              referrerPolicy="strict-origin-when-cross-origin"
              onLoad={() => setFrameLoaded(true)}
              className="block h-[min(78vh,900px)] min-h-[620px] w-full bg-white"
            />
          ) : (
            <div className="grid min-h-64 place-items-center px-6 text-center text-sm text-slate-500">
              The checkout will appear here after you enter a valid transaction reference.
            </div>
          )}
        </section>

        <p className="text-xs leading-5 text-slate-500">
          The iframe load event alone does not confirm a successful HTTP response. In browser DevTools, inspect the request to <code>paymentdev.routepay.com/pay/…</code> for its status and response headers.
        </p>
      </div>
    </main>
  )
}

export default CheckoutIframeTest
