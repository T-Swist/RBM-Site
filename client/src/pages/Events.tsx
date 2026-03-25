import { Link } from 'react-router-dom';

const Events = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-end justify-between gap-4">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Events</h1>
        <Link to="/" className="text-primary hover:underline">
          Back home
        </Link>
      </div>
      <p className="mt-4 text-gray-600">All upcoming events will appear here.</p>
    </div>
  );
};

export default Events;
