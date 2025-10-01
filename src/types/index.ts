export interface Product {
  id: number;
  name: string;
  price: number;
  originalPrice?: number;
  category: string;
  description?: string;
  image?: string;
  images?: string[];
  stock: number;
  rating?: number;
  reviewCount?: number;
  isNew?: boolean;
  isOnSale?: boolean;
  tags?: string[];
}

export interface User {
  id: number;
  email: string;
  name: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface WishlistItem {
  product: Product;
  addedAt: string;
}

export interface Review {
  id: number;
  userId: number;
  userName: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface Order {
  id: number;
  userId: number;
  items: CartItem[];
  total: number;
  status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface TestResult {
  id: string;
  name: string;
  status: 'pass' | 'fail' | 'pending';
  duration: number;
  browser: string;
  error?: string;
  timestamp: string;
}

export interface TestSuite {
  name: string;
  tests: TestResult[];
  totalTests: number;
  passedTests: number;
  failedTests: number;
  pendingTests: number;
}