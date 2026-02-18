// types/car.ts
export interface Car {
  id: string;
  make: string;
  model: string;
  year: number;
  pricePerDay: number;
  transmission: 'Automatic' | 'Manual';
  fuelType: 'Petrol' | 'Diesel' | 'Electric';
  imageUrl: string;
  isAvailable: boolean;
}