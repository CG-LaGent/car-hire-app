import { Car } from "@/types/car";

interface CarCardProps {
  car: Car;
}

export default function CarCard({ car }: CarCardProps) {
  return (
    <div className="border rounded-xl overflow-hidden shadow-sm hover:shadow-md transition">
      <img 
        src={car.imageUrl} 
        alt={`${car.make} ${car.model}`} 
        className="w-full h-48 object-cover"
      />
      <div className="p-4">
        <div className="flex justify-between items-center mb-2">
          <h3 className="text-lg font-bold">{car.make} {car.model}</h3>
          <span className="text-sm bg-gray-100 px-2 py-1 rounded">{car.year}</span>
        </div>
        <p className="text-gray-600 mb-4">${car.pricePerDay} / day</p>
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
          View Details
        </button>
      </div>
    </div>
  );
}