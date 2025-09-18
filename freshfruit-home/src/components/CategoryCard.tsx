import { Link } from 'react-router-dom';

interface Props {
  name: string;
  img: string;
}

function CategoryCard({ name, img }: Props) {
  return (
    <Link
      to={`/category/${encodeURIComponent(name)}`}   
      className="flex flex-col items-center bg-white rounded-lg shadow p-4 hover:shadow-md transition"
    >
      <img src={img} alt={name} className="w-24 h-24 object-cover mb-2 rounded-full" />
      <span className="font-medium">{name}</span>
    </Link>
  );
}

export default CategoryCard;
