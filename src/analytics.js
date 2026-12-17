import { getApp, getApps, initializeApp } from 'firebase/app'
import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: 'AIzaSyBGDCmVmHON-Nl6wNUNtccX0ZpZV3IDTg0',
  authDomain: 'my-first-steps-daycare.firebaseapp.com',
  databaseURL: 'https://my-first-steps-daycare.firebaseio.com',
  projectId: 'my-first-steps-daycare',
  storageBucket: 'my-first-steps-daycare.appspot.com',
  messagingSenderId: '334391913042',
  appId: '1:334391913042:web:37f27cb788c375859dcd8b',
  measurementId: 'G-78R999VFH8'
}

let analyticsPromise = null

export function initAnalytics () {
  if (analyticsPromise) return analyticsPromise

  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return Promise.resolve(null)
  }

  const { hostname } = window.location
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return Promise.resolve(null)
  }

  analyticsPromise = isSupported()
    .then((supported) => {
      if (!supported) return null
      const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
      return getAnalytics(app)
    })
    .catch(() => null)

  return analyticsPromise
}

export function trackPageView (pagePath) {
  initAnalytics().then((analytics) => {
    if (analytics) {
      logEvent(analytics, 'page_view', { page_path: pagePath })
    }
  })
}
