import { motion } from 'framer-motion';
import { FiCalendar, FiUsers, FiBookOpen, FiHeart } from 'react-icons/fi';

const services = [
  {
    icon: <FiCalendar size={40} className="text-primary" />,
    title: "Sunday Service",
    description: "Join us every Sunday at 10:00 AM for worship and the Word.",
    link: "/services",
  },
  {
    icon: <FiUsers size={40} className="text-primary" />,
    title: "Small Groups",
    description: "Connect with others in our midweek small group gatherings.",
    link: "/small-groups",
  },
  {
    icon: <FiBookOpen size={40} className="text-primary" />,
    title: "Bible Study",
    description: "Deepen your understanding of God's Word in our weekly studies.",
    link: "/bible-study",
  },
  {
    icon: <FiHeart size={40} className="text-primary" />,
    title: "Outreach",
    description: "Be part of our mission to serve the community with love.",
    link: "/outreach",
  },
];

const ServiceCards = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {services.map((service, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.1 }}
          className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow"
        >
          <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-4">
            {service.icon}
          </div>
          <h3 className="text-xl font-bold mb-2 text-gray-900">{service.title}</h3>
          <p className="text-gray-600 mb-4">{service.description}</p>
          <a
            href={service.link}
            className="text-primary font-medium hover:underline inline-flex items-center"
          >
            Learn more
            <svg
              className="w-4 h-4 ml-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </a>
        </motion.div>
      ))}
    </div>
  );
};

export default ServiceCards;