import { getApp, getApps, initializeApp } from 'firebase/app'
import { initializeAppCheck, ReCaptchaEnterpriseProvider } from 'firebase/app-check'
import { getAnalytics, isSupported, logEvent } from 'firebase/analytics'

const RECAPTCHA_ENTERPRISE_SITE_KEY = '6LdKXkkuAAAAADNn42mhVpYIxwxze164IFRYXuGn'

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
let appCheckInitialized = false

export function initAnalytics () {
  if (analyticsPromise) return analyticsPromise

  if (typeof window === 'undefined' || import.meta.env.MODE === 'test') {
    return Promise.resolve(null)
  }

  const { hostname } = window.location
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return Promise.resolve(null)
  }

  const app = getApps().length ? getApp() : initializeApp(firebaseConfig)

  if (!appCheckInitialized) {
    appCheckInitialized = true
    initializeAppCheck(app, {
      provider: new ReCaptchaEnterpriseProvider(RECAPTCHA_ENTERPRISE_SITE_KEY),
      isTokenAutoRefreshEnabled: true
    })
  }

  analyticsPromise = isSupported()
    .then((supported) => (supported ? getAnalytics(app) : null))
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
