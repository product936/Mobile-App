/** Sub-brands a user can switch between from the Home header (sample data). */
export type Brand = { name: string; stores: number };

export const BRANDS: Brand[] = [
  { name: 'Tata Commercial Vehicle', stores: 7 },
  { name: 'Tata Passenger Vehicles', stores: 12 },
  { name: 'Tata.ev', stores: 5 },
  { name: 'Tata Smart Fleet', stores: 3 },
];
