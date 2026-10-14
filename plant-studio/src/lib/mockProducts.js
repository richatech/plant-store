export const mockProducts = [
  {
    id: 1,
    name: 'Monstera Deliciosa',
    category: 'Tropical foliage',
    price: 128,
    rating: 4.9,
    tag: 'Bestseller',
    image:
      'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 2,
    name: 'Snake Plant',
    category: 'Air-purifying',
    price: 96,
    rating: 4.8,
    tag: 'Low maintenance',
    image:
      'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 3,
    name: 'Peace Lily',
    category: 'Soft greenery',
    price: 84,
    rating: 4.7,
    tag: 'New arrival',
    image:
      'https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 4,
    name: 'ZZ Plant',
    category: 'Statement piece',
    price: 110,
    rating: 4.9,
    tag: 'Top rated',
    image:
      'https://images.unsplash.com/photo-1512428813834-c702c7702b78?auto=format&fit=crop&w=900&q=80',
  },
]

export const fetchMockProducts = () =>
  new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockProducts)
    }, 500)
  })
