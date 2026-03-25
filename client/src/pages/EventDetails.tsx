import { Link, useParams } from 'react-router-dom';

const EventDetails = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Event Details</h1>
      <p className="mt-2 text-gray-600">Event ID: {id}</p>
      <div className="mt-6">
        <Link to="/events" className="text-primary hover:underline">
          Back to events
        </Link>
      </div>
    </div>
  );
};

export default EventDetails;
