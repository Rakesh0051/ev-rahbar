export interface EV {
  id: string;
  name: string;
  brand: string;
  price: number;
  range: number;
  battery: number;
  topSpeed: number;
  category: '2-Wheeler' | '4-Wheeler';
  image?: string;
  description?: string;
}

export const evData: EV[] = [
  {
    id: "1",
    name: "Nexon EV Max",
    brand: "Tata",
    price: 1899000,
    range: 437,
    battery: 40.5,
    topSpeed: 140,
    category: "4-Wheeler",
    description: "Premium SUV with excellent range and performance."
  },
  {
    id: "2",
    name: "450X",
    brand: "Ather",
    price: 154000,
    range: 146,
    battery: 3.7,
    topSpeed: 90,
    category: "2-Wheeler",
    description: "Smart scooter with advanced connectivity features."
  },
  {
    id: "3",
    name: "ZS EV",
    brand: "MG",
    price: 2499000,
    range: 461,
    battery: 50.3,
    topSpeed: 175,
    category: "4-Wheeler",
    description: "Luxury sedan with cutting-edge technology."
  },
  {
    id: "4",
    name: "S1 Pro",
    brand: "Ola",
    price: 140000,
    range: 181,
    battery: 4.0,
    topSpeed: 116,
    category: "2-Wheeler",
    description: "Electric scooter with superior battery life."
  },
  {
    id: "5",
    name: "Tigor EV",
    brand: "Tata",
    price: 1299000,
    range: 306,
    battery: 26.0,
    topSpeed: 120,
    category: "4-Wheeler",
    description: "Affordable sedan perfect for city driving."
  },
  {
    id: "6",
    name: "Rorr",
    brand: "Revolt",
    price: 99000,
    range: 150,
    battery: 3.24,
    topSpeed: 85,
    category: "2-Wheeler",
    description: "Retro-styled electric motorcycle."
  },
  {
    id: "7",
    name: "Hector EV",
    brand: "MG",
    price: 2999000,
    range: 402,
    battery: 52.0,
    topSpeed: 150,
    category: "4-Wheeler",
    description: "Powerful SUV with ample space."
  },
  {
    id: "8",
    name: "450 Plus",
    brand: "Ather",
    price: 129000,
    range: 111,
    battery: 2.9,
    topSpeed: 80,
    category: "2-Wheeler",
    description: "Entry-level electric scooter."
  }
];