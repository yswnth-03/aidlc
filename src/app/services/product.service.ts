// AI-Generated Code - 2026-01-23 - Auto

import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    // Men's Clothing
    {
      id: 1,
      name: 'Classic White T-Shirt',
      description: 'Premium cotton t-shirt with perfect fit. Comfortable and stylish for everyday wear.',
      price: 29.99,
      image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'FashionHub',
      rating: 4.5,
      inStock: true
    },
    {
      id: 2,
      name: 'Slim Fit Denim Jeans',
      description: 'Modern slim-fit jeans with stretch fabric. Perfect for casual and semi-formal occasions.',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'DenimCo',
      rating: 4.7,
      inStock: true
    },
    {
      id: 3,
      name: 'Navy Blue Blazer',
      description: 'Elegant navy blue blazer for formal occasions. Tailored fit with premium fabric.',
      price: 149.99,
      image: 'https://images.unsplash.com/photo-1594938291221-94f18e0e0d3b?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'EliteWear',
      rating: 4.8,
      inStock: true
    },
    {
      id: 4,
      name: 'Cotton Polo Shirt',
      description: 'Classic polo shirt in various colors. Breathable fabric perfect for summer.',
      price: 39.99,
      image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'SportStyle',
      rating: 4.4,
      inStock: true
    },
    {
      id: 5,
      name: 'Leather Jacket',
      description: 'Genuine leather jacket with modern design. Durable and stylish for all seasons.',
      price: 199.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'LeatherCraft',
      rating: 4.9,
      inStock: true
    },
    {
      id: 6,
      name: 'Cargo Pants',
      description: 'Comfortable cargo pants with multiple pockets. Perfect for outdoor activities.',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'AdventureWear',
      rating: 4.3,
      inStock: true
    },
    {
      id: 7,
      name: 'Wool Sweater',
      description: 'Warm wool sweater for winter. Soft and cozy with classic design.',
      price: 69.99,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'CozyWear',
      rating: 4.6,
      inStock: true
    },
    {
      id: 8,
      name: 'Chino Trousers',
      description: 'Smart chino trousers for business casual look. Versatile and comfortable.',
      price: 64.99,
      image: 'https://images.unsplash.com/photo-1624378515195-6bbdb73f219b?w=500&h=500&fit=crop',
      category: 'men',
      brand: 'BusinessCasual',
      rating: 4.5,
      inStock: true
    },
    // Women's Clothing
    {
      id: 9,
      name: 'Floral Summer Dress',
      description: 'Beautiful floral print dress perfect for summer. Lightweight and elegant.',
      price: 59.99,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'FashionFlora',
      rating: 4.7,
      inStock: true
    },
    {
      id: 10,
      name: 'High-Waisted Jeans',
      description: 'Trendy high-waisted jeans with perfect fit. Flattering for all body types.',
      price: 74.99,
      image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'DenimCo',
      rating: 4.6,
      inStock: true
    },
    {
      id: 11,
      name: 'Silk Blouse',
      description: 'Elegant silk blouse for office or evening wear. Luxurious feel and look.',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'LuxuryWear',
      rating: 4.8,
      inStock: true
    },
    {
      id: 12,
      name: 'Knit Cardigan',
      description: 'Cozy knit cardigan perfect for layering. Soft and warm for autumn days.',
      price: 54.99,
      image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'CozyWear',
      rating: 4.5,
      inStock: true
    },
    {
      id: 13,
      name: 'Maxi Skirt',
      description: 'Flowing maxi skirt with elegant design. Perfect for casual and formal occasions.',
      price: 49.99,
      image: 'https://images.unsplash.com/photo-1594633313593-bab3825d0caf?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'Elegance',
      rating: 4.4,
      inStock: true
    },
    {
      id: 14,
      name: 'Leather Moto Jacket',
      description: 'Stylish leather moto jacket with modern cut. Edgy and fashionable.',
      price: 179.99,
      image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'LeatherCraft',
      rating: 4.9,
      inStock: true
    },
    {
      id: 15,
      name: 'Wrap Dress',
      description: 'Classic wrap dress that flatters every figure. Versatile and timeless.',
      price: 64.99,
      image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'FashionFlora',
      rating: 4.6,
      inStock: true
    },
    {
      id: 16,
      name: 'Crop Top & Wide Leg Pants',
      description: 'Modern two-piece set with crop top and wide leg pants. Trendy and comfortable.',
      price: 79.99,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&h=500&fit=crop',
      category: 'women',
      brand: 'TrendyStyle',
      rating: 4.5,
      inStock: true
    }
  ];

  constructor() { }

  getAllProducts(): Product[] {
    return this.products;
  }

  getProductsByCategory(category: 'men' | 'women'): Product[] {
    return this.products.filter(product => product.category === category);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }
}
