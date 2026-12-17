const FIREBASE_SCRIPTS = [
  '/__/firebase/13.5.1/firebase-app-compat.js',
  '/__/firebase/13.5.1/firebase-analytics-compat.js',
  '/__/firebase/init.js'
]

function loadScript (src) {
  return new Promise((resolve) => {
    const script = document.createElement('script')
    script.src = src
    script.onload = resolve
    script.onerror = resolve
    document.body.appendChild(script)
  })
}

export function initAnalytics () {
  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return
  }

  const { hostname } = window.location
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return
  }

  FIREBASE_SCRIPTS.reduce(
    (chain, src) => chain.then(() => loadScript(src)),
    Promise.resolve()
  ).then(() => {
    if (typeof window.firebase !== 'undefined' && typeof window.firebase.analytics === 'function') {
      window.firebase.analytics()
    }
  })
}
