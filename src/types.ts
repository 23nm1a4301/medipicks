export interface Product {
  id: string;
  name: string;
  brand: string;
  genericName: string;
  category: 'Fever & Pain Relief' | 'Cold & Flu' | 'Diabetes Care' | 'Heart Care' | 'Digestive Health' | 'Skin Care' | 'Vitamins' | 'Women\'s Health' | 'Men\'s Health' | 'Baby Care' | 'Senior Care' | 'First Aid';
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  prescriptionRequired: boolean;
  description: string;
  dosage: string;
  sideEffects: string[];
  precautions: string[];
  ingredients: string[];
  symptomTags: string[];
  ageGroup: 'All Ages' | 'Adults Only' | 'Children' | 'Seniors';
  availability: boolean;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Coupon {
  code: string;
  discountPercent: number;
  minAmount: number;
  description: string;
}

export interface Order {
  id: string;
  date: string;
  items: {
    productId: string;
    name: string;
    price: number;
    quantity: number;
    image: string;
  }[];
  subtotal: number;
  discount: number;
  total: number;
  status: 'Pending Verification' | 'Processing' | 'Shipped' | 'Delivered';
  prescriptionVerified: boolean;
  paymentMethod: string;
  shippingAddress: {
    fullName: string;
    phone: string;
    addressLine: string;
    city: string;
    state: string;
    zipCode: string;
  };
}

export interface VitalRecord {
  id: string;
  date: string;
  type: 'Blood Pressure' | 'Blood Sugar' | 'Body Temperature' | 'Heart Rate';
  value: string; // e.g., "120/80 mmHg" or "98.6 °F"
  notes?: string;
  status: 'Normal' | 'Alert' | 'Warning';
}

export interface RefillReminder {
  id: string;
  medicineName: string;
  dosage: string;
  frequency: string; // "Once daily", "Twice daily", etc.
  remainingPills: number;
  totalPills: number;
  nextDoseDate: string;
  active: boolean;
}

export interface BlogItem {
  id: string;
  title: string;
  category: 'Wellness' | 'Safety' | 'Condition Care' | 'Nutrition';
  summary: string;
  content: string;
  readTime: string;
  date: string;
  author: string;
  image: string;
}
