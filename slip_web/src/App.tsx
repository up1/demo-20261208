import { useEffect, useSyncExternalStore } from 'react'
import SlipReviewPage from './features/slip-review/SlipReviewPage'
import SlipDashboard from './features/dashboard/SlipDashboard'

const subscribe = (notify: () => void) => {
  window.addEventListener('hashchange', notify)
  return () => window.removeEventListener('hashchange', notify)
}
const getRoute = () => window.location.hash === '#dashboard'

function App() {
  const dashboard = useSyncExternalStore(subscribe, getRoute, () => false)
  useEffect(() => {
    window.scrollTo(0, 0)
    document.querySelector<HTMLElement>('main:not([hidden] main) h1')?.focus({ preventScroll: true })
  }, [dashboard])
  return <>
    <div hidden={dashboard}><SlipReviewPage /></div>
    {dashboard && <SlipDashboard />}
  </>
}

export default App
