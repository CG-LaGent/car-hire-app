import { Car } from "@/types/car";

export const MOCK_CARS: Car[] = [
  {
    id: "1",
    make: "Toyota",
    model: "Camry",
    year: 2023,
    pricePerDay: 50,
    transmission: "Automatic",
    fuelType: "Petrol",
    imageUrl: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=400",
    isAvailable: true,
  },
  {
    id: "2",
    make: "Tesla",
    model: "Model 3",
    year: 2024,
    pricePerDay: 85,
    transmission: "Automatic",
    fuelType: "Electric",
    imageUrl: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?q=80&w=400",
    isAvailable: true,
  }
];