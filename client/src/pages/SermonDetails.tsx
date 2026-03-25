import { Link, useParams } from 'react-router-dom';

const SermonDetails = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Sermon Details</h1>
      <p className="mt-2 text-gray-600">Sermon ID: {id}</p>
      <div className="mt-6">
        <Link to="/sermons" className="text-primary hover:underline">
          Back to sermons
        </Link>
      </div>
    </div>
  );
};

export default SermonDetails;
