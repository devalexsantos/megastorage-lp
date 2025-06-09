export interface Volume {
  id: number;
  name: string;
  size: number;
  category: 'sala' | 'quarto' | 'cozinha' | 'escritorio' | 'diversos' | 'embalagens';
  quantity: number;
}

export const volumes: Volume[] = [
  {
    id: 1,
    name: 'Armário 3 Portas',
    size: 1.60,
    category: 'sala',
    quantity: 0
  },
  {
    id: 2,
    name: 'Cristaleira',
    size: 0.80,
    category: 'sala',
    quantity: 0
  },
  {
    id: 3,
    name: 'Mesa de Centro',
    size: 0.30,
    category: 'sala',
    quantity: 0
  },
  {
    id: 4,
    name: 'Mesa de Jantar',
    size: 1.00,
    category: 'sala',
    quantity: 0
  },
  {
    id: 5,
    name: 'Poltrona',
    size: 0.50,
    category: 'sala',
    quantity: 0
  },
  {
    id: 6,
    name: "Pufe",
    size: 0.06,
    category: 'sala',
    quantity: 0
  },
  {
    id: 7,
    name: 'Sofá 2 Lugares',
    size: 1.00,
    category: 'sala',
    quantity: 0
  },
  {
    id: 8,
    name: 'Sofá 3 Lugares',
    size: 1.50,
    category: 'sala',
    quantity: 0
  },
  {
    id: 9,
    name: 'Sofá 4 Lugares',
    size: 2.00,
    category: 'sala',
    quantity: 0
  },
  {
    id: 10,
    name: 'Sofá com Chaise',
    size: 1.67,
    category: 'sala',
    quantity: 0
  }
]
