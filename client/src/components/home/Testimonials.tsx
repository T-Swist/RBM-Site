import { motion } from 'framer-motion';

const testimonials = [
  {
    id: 1,
    name: "Sarah Johnson",
    role: "Member since 2018",
    content:
      "RBM Rehab has been a blessing to my life. The teachings have transformed my spiritual journey and the community is so welcoming and supportive.",
    image: "/images/testimonial-1.jpg",
  },
  {
    id: 2,
    name: "Michael Brown",
    role: "Volunteer",
    content:
      "Serving in this church has been one of the most rewarding experiences. The leadership is inspiring and the vision is clear and impactful.",
    image: "/images/testimonial-2.jpg",
  },
  {
    id: 3,
    name: "The Williams Family",
    role: "Members since 2020",
    content:
      "Our family has found a home here. The children's ministry is excellent, and we've grown so much in our faith through the various programs.",
    image: "/images/testimonial-3.jpg",
  },
];

const Testimonials = () => {
  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
          What People Are Saying
        </h2>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Hear from members of our community about their experiences.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div
            key={testimonial.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-lg shadow-md"
          >
            <div className="flex items-center mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                <p className="text-sm text-gray-500">{testimonial.role}</p>
              </div>
            </div>
            <p className="text-gray-600 italic">"{testimonial.content}"</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;