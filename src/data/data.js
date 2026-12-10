// src/data/data.js

import food1 from '../assets/images/food1.png'
import food2 from '../assets/images/food2.png'
import shop1 from '../assets/images/shop1.png'
import shop2 from '../assets/images/shop2.png'

export const featuredFoods = [
  {
    id: 1,
    foodName: 'Crispy Chicken Bowl',
    foodImage: food1,
    shopName: "Jihyo's Kitchen",
    shopImage: shop1,
    shopAddress: '123 Main St, Downtown',
    distanceKm: 1,
    price: 149,
  },
  {
    id: 2,
    foodName: 'Spicy Ramen Deluxe',
    foodImage: food2,
    shopName: 'You Ramen House',
    shopImage: shop2,
    shopAddress: '45 Sakura Ave, Midtown',
    distanceKm: 1.8,
    price: 189,
  },
  {
    id: 3,
    foodName: 'Grilled Beef Rice',
    foodImage: food1,
    shopName: 'Patlunag Grill',
    shopImage: shop2,
    shopAddress: '78 Oak Street, Riverside',
    distanceKm: 0.6,
    price: 129,
  },
  {
    id: 4,
    foodName: 'Cheesy Pasta Supreme',
    foodImage: food2,
    shopName: 'Casa Jihyo',
    shopImage: shop1,
    shopAddress: '22 Vine Blvd, Uptown',
    distanceKm: 2.4,
    price: 175,
  },
]

export const popularFoods = [
  {
    id: 5,
    foodName: 'BBQ Pork Skewers',
    foodImage: food2,
    shopName: 'Street Grill Co.',
    shopImage: shop1,
    shopAddress: '5 Market Lane, Old Town',
    distanceKm: 0.9,
    price: 99,
  },
  {
    id: 6,
    foodName: 'Fresh Salmon Sushi',
    foodImage: food1,
    shopName: 'Ocean Bites',
    shopImage: shop2,
    shopAddress: '301 Harbor Rd, Bay Area',
    distanceKm: 3.1,
    price: 249,
  },
  {
    id: 7,
    foodName: 'Beef Burger Stack',
    foodImage: food2,
    shopName: 'Burger Hub',
    shopImage: shop1,
    shopAddress: '90 West Ave, Downtown',
    distanceKm: 1.2,
    price: 159,
  },
  {
    id: 8,
    foodName: 'Mango Sticky Rice',
    foodImage: food1,
    shopName: 'Sweet Thai Corner',
    shopImage: shop2,
    shopAddress: '14 Palm St, Eastside',
    distanceKm: 2.0,
    price: 109,
  },
]