import ServiceCards from '@/components/home/ServiceCards';
import UpcomingEvents from '@/components/home/UpcomingEvents';
import Testimonials from '@/components/home/Testimonials';
import CTA from '@/components/common/CTA';
import Hero from '@/components/home/Hero';

const Home = () => {
  return (
    <div className="space-y-16 md:space-y-24">
      <Hero />
      
      <section className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Welcome to RBM Rehab
          </h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            A place of healing, hope, and restoration. Join us as we grow in faith and serve our community.
          </p>
        </div>

        <ServiceCards />
      </section>

      <section className="bg-gray-50 py-16">
        <UpcomingEvents />
      </section>

      <section className="container mx-auto px-4">
        <Testimonials />
      </section>

      <CTA
        title="Ready to Start Your Journey?"
        description="Join us this Sunday for worship and fellowship."
        buttonText="View Service Times"
        buttonLink="/services"
      />
    </div>
  );
};

export default Home;