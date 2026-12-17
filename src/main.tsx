import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import './styles.css'

class SiteErrorBoundary extends React.Component<React.PropsWithChildren, { failed: boolean }> {
  state = { failed: false }

  static getDerivedStateFromError() {
    return { failed: true }
  }

  componentDidCatch(error: Error) {
    console.error('Website render error:', error)
  }

  render() {
    if (this.state.failed) {
      return (
        <main dir="rtl" style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, background: '#08172a', color: '#fff', fontFamily: 'Cairo, sans-serif', textAlign: 'center' }}>
          <section style={{ maxWidth: 520 }}>
            <h1 style={{ color: '#d5b36a' }}>نواجه مشكلة في تحميل الموقع</h1>
            <p>حدث خطأ أثناء تشغيل الصفحة. حدّث الصفحة، وإذا استمرت المشكلة تواصل معنا عبر واتساب.</p>
            <a href="https://wa.me/963991936353" style={{ display: 'inline-block', marginTop: 16, padding: '12px 22px', borderRadius: 8, background: '#d5b36a', color: '#08172a', textDecoration: 'none' }}>التواصل مع شركة مندو</a>
          </section>
        </main>
      )
    }
    return this.props.children
  }
}

const rootElement = document.getElementById('root')
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <SiteErrorBoundary>
          <App />
        </SiteErrorBoundary>
      </BrowserRouter>
    </React.StrictMode>
  )
}
