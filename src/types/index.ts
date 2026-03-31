// Database types for the platform
export interface User {
  id: string;
  email: string;
  nickname: string;
  avatar_url: string | null;
  bio: string | null;
  role: 'user' | 'admin';
  created_at: string;
  updated_at: string;
}

export interface Skill {
  id: string;
  user_id: string;
  title: string;
  content: string;
  summary: string;
  cover_image: string | null;
  category: string;
  tags: string[];
  view_count: number;
  like_count: number;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface Product {
  id: string;
  user_id: string;
  title: string;
  description: string;
  price: number;
  images: string[];
  video_url: string | null;
  stock: number;
  status: 'active' | 'inactive';
  category: string;
  created_at: string;
  updated_at: string;
  user?: User;
}

export interface SavingTip {
  id: string;
  user_id: string;
  title: string;
  content: string;
  cover_image: string | null;
  category: string;
  saving_amount: number | null;
  like_count: number;
  created_at: string;
  user?: User;
}

export interface Job {
  id: string;
  user_id?: string;
  company_name: string;
  title: string;
  description: string;
  requirements: string;
  salary_range: string;
  location: string;
  job_type: 'full-time' | 'part-time' | 'contract' | 'remote';
  status: 'active' | 'closed';
  created_at: string;
}

export interface Order {
  id: string;
  user_id: string;
  status: 'pending' | 'paid' | 'shipped' | 'delivered' | 'cancelled';
  total_amount: number;
  shipping_address: ShippingAddress;
  created_at: string;
  updated_at: string;
  order_items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  order_id: string;
  product_id: string;
  quantity: number;
  price: number;
  product?: Product;
}

export interface ShippingAddress {
  name: string;
  phone: string;
  province: string;
  city: string;
  district: string;
  detail: string;
}

export interface CartItem {
  id: string;
  user_id: string;
  product_id: string;
  quantity: number;
  product?: Product;
}

export interface Favorite {
  id: string;
  user_id: string;
  item_type: 'product' | 'skill' | 'job' | 'saving_tip';
  item_id: string;
  created_at: string;
}

export type Category = {
  id: string;
  name: string;
  slug: string;
  icon?: string;
};

export interface Comment {
  id: string;
  user_id: string;
  item_type: string;
  item_id: string;
  content: string;
  created_at: string;
  user?: User;
}
