import { Suspense, lazy } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

// Layouts
import MainLayout from '@/components/layout/MainLayout';

// Pages
const Home = lazy(() => import('@/pages/Home'));
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const Events = lazy(() => import('@/pages/Events'));
const EventDetails = lazy(() => import('@/pages/EventDetails'));
const Sermons = lazy(() => import('@/pages/Sermons'));
const SermonDetails = lazy(() => import('@/pages/SermonDetails'));
const Give = lazy(() => import('@/pages/Give'));
const Contact = lazy(() => import('@/pages/Contact'));
const NotFound = lazy(() => import('@/pages/NotFound'));

// Loading component
const PageLoader = () => (
  <div className="flex items-center justify-center min-h-screen">
    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
  </div>
);

function App() {
  return (
    <>
      <Helmet
        titleTemplate="%s | RBM Rehab"
        defaultTitle="RBM Rehab - Transforming Lives Through Faith"
      >
        <meta
          name="description"
          content="RBM Rehab - A place Where God is restoring Life, and renewing hope"
        />
        <meta property="og:type" content="website" />
        <meta property="og:site_name" content="RBM Rehab" />
      </Helmet>

      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<MainLayout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="services" element={<Services />} />
            <Route path="events" element={<Events />} />
            <Route path="events/:id" element={<EventDetails />} />
            <Route path="sermons" element={<Sermons />} />
            <Route path="sermons/:id" element={<SermonDetails />} />
            <Route path="give" element={<Give />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </Suspense>
    </>
  );
}

export default App;