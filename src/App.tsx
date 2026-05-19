import { useEffect, useState } from 'react'
import { CustomerApp } from './customer'
import { MerchantApp } from './merchant'
import { RiderApp } from './rider'
import { Button, HapnLogo } from './components/ui'

function usePathname() {
  const [pathname, setPathname] = useState(() => window.location.pathname.replace(/\/$/, '') || '/')

  useEffect(() => {
    const update = () => setPathname(window.location.pathname.replace(/\/$/, '') || '/')
    window.addEventListener('popstate', update)
    return () => window.removeEventListener('popstate', update)
  }, [])

  return pathname
}

function navigate(path: string) {
  const normalized = path.replace(/\/$/, '') || '/'
  window.history.pushState({}, '', normalized)
  window.dispatchEvent(new PopStateEvent('popstate'))
}

function Landing() {
  return (
    <main className="landing-page">
      <div className="landing-hero">
        <HapnLogo size={94} />
        <h1>Hap'n prototype demo</h1>
        <p>Three route-based mobile app experiences: Customer, Merchant, and Rider.</p>
      </div>
      <div className="landing-grid">
        <article className="landing-card customer">
          <span>Customer App</span>
          <p>Discover, order, and track Davao's local food, drinks, and events.</p>
          <Button onClick={() => navigate('/customer')}>Open /customer</Button>
        </article>
        <article className="landing-card merchant">
          <span>Merchant App</span>
          <p>Run the shop: dashboard, orders, menu, promos, reviews, settings.</p>
          <Button onClick={() => navigate('/merchant')}>Open /merchant</Button>
        </article>
        <article className="landing-card rider">
          <span>Rider App</span>
          <p>Onboard, accept jobs, navigate, deliver, and watch earnings build.</p>
          <Button onClick={() => navigate('/rider')}>Open /rider</Button>
        </article>
      </div>
    </main>
  )
}

function AppRouter() {
  const pathname = usePathname()

  if (pathname === '/customer') return <CustomerApp />
  if (pathname === '/merchant') return <MerchantApp />
  if (pathname === '/rider') return <RiderApp />

  return <Landing />
}

export default AppRouter
