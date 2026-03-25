import { Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import ScrollToTop from '@/components/common/ScrollToTop';

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>RBM Rehab - Transforming Lives Through Faith</title>
        <meta
          name="description"
          content="RBM Rehab - A place of healing, hope, and restoration through faith in Christ."
        />
      </Helmet>

      <Header />

      <main className="flex-grow">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Outlet />
        </motion.div>
      </main>

      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default MainLayout;