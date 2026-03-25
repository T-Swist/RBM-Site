import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

interface CTAProps {
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  secondaryButtonText?: string;
  secondaryButtonLink?: string;
  className?: string;
}

const CTA = ({
  title,
  description,
  buttonText,
  buttonLink,
  secondaryButtonText,
  secondaryButtonLink,
  className = '',
}: CTAProps) => {
  return (
    <section className={`bg-primary text-white py-16 ${className}`}>
      <div className="container mx-auto px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-3xl mx-auto"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{title}</h2>
          <p className="text-xl text-primary-100 mb-8">{description}</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link
              to={buttonLink}
              className="bg-white text-primary hover:bg-gray-100 font-semibold py-3 px-8 rounded-md transition-colors"
            >
              {buttonText}
            </Link>
            {secondaryButtonText && secondaryButtonLink && (
              <Link
                to={secondaryButtonLink}
                className="bg-transparent border-2 border-white hover:bg-white/10 font-semibold py-3 px-8 rounded-md transition-colors"
              >
                {secondaryButtonText}
              </Link>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default CTA;