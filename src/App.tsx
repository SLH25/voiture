import { MotionConfig } from 'framer-motion'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '@/components/layout/Layout'
import { ScrollToTop } from '@/components/layout/ScrollToTop'
import { About } from '@/pages/About'
import { Contact } from '@/pages/Contact'
import { Fleet } from '@/pages/Fleet'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'
import { VehicleDetails } from '@/pages/VehicleDetails'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="vehicules" element={<Fleet />} />
            <Route path="vehicules/:slug" element={<VehicleDetails />} />
            <Route path="a-propos" element={<About />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  )
}
