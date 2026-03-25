import { motion } from 'framer-motion';
import { FiCalendar, FiMapPin } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const events = [
  {
    id: 1,
    title: "Sunday Worship Service",
    date: "2025-01-14",
    time: "10:00 AM",
    location: "Main Sanctuary",
    description: "Join us for a powerful time of worship and the Word.",
    image: "/images/event-worship.jpg",
  },
  {
    id: 2,
    title: "Bible Study",
    date: "2025-01-16",
    time: "7:00 PM",
    location: "Fellowship Hall",
    description: "Midweek Bible study and prayer meeting.",
    image: "/images/event-bible-study.jpg",
  },
  {
    id: 3,
    title: "Community Outreach",
    date: "2025-01-20",
    time: "9:00 AM",
    location: "Downtown Area",
    description: "Serving our community with love and compassion.",
    image: "/images/event-outreach.jpg",
  },
];

const UpcomingEvents = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          Upcoming Events
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Join us for our upcoming services, events, and community activities.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event, index) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow"
          >
            <div className="h-48 overflow-hidden">
              <img
                src={event.image}
                alt={event.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="p-6">
              <div className="flex items-center text-sm text-gray-500 mb-2">
                <FiCalendar size={16} className="mr-1" />
                <span>
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'short',
                    month: 'short',
                    day: 'numeric',
                  })}
                  {' • '}
                  {event.time}
                </span>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{event.title}</h3>
              <div className="flex items-center text-sm text-gray-600 mb-3">
                <FiMapPin size={16} className="mr-1" />
                <span>{event.location}</span>
              </div>
              <p className="text-gray-600 mb-4 line-clamp-2">{event.description}</p>
              <Link
                to={`/events/${event.id}`}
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
              </Link>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="text-center mt-10">
        <Link
          to="/events"
          className="inline-block bg-primary hover:bg-primary-dark text-white font-semibold py-3 px-8 rounded-md transition-colors"
        >
          View All Events
        </Link>
      </div>
    </div>
  );
};

export default UpcomingEvents;