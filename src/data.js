export const PRODUCTS = [
  {
    type: 'custom',
    label: 'Réparation',
    category: 'Réparation',
  },
  {
    type: 'fixed',
    label: 'Scan',
    category: 'Service',
    price: 0.2,
  },
  {
    type: 'fixed',
    label: 'Impression N/B',
    category: 'Impression',
    price: 0.5,
  },
  {
    type: 'fixed',
    label: 'Impression couleur',
    category: 'Impression',
    price: 0.8,
  },
  {
    type: 'fixed',
    label: 'Photocopie N/B',
    category: 'Photocopie',
    price: 0.2,
  },
  {
    type: 'fixed',
    label: 'Photocopie couleur',
    category: 'Photocopie',
    price: 0.5,
  },
  {
    type: 'options',
    label: 'Accessoires',
    category: 'Accessoires',
    options: [
      { label: 'Chargeur 10€', price: 10 },
      { label: 'Chargeur 15€', price: 15 },
      { label: 'Chargeur 25€', price: 25 },
      { label: 'Coque 10€', price: 10 },
      { label: 'Coque 15€', price: 15 },
      { label: 'Vitre protectrice 10€', price: 10 },
      { label: 'Vitre protectrice 15€', price: 15 },
    ],
  },
]