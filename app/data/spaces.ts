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
  },
  {
    id: 11,
    name: 'Armário 2 Portas',
    size: 1.00,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 12,
    name: 'Beliche',
    size: 2.20,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 13,
    name: 'Berço com Colchão',
    size: 0.30,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 14,
    name: 'Cama Queen',
    size: 0.65,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 15,
    name: 'Cama de Casal',
    size: 1.70,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 16,
    name: 'Cama de Solteiro',
    size: 0.50,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 17,
    name: 'Cama King',
    size: 1.06,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 18,
    name: 'Cesto de Roupa',
    size: 0.20,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 19,
    name: 'Colchão Casal',
    size: 0.65,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 20,
    name: 'Colchão Solteiro',
    size: 0.25,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 21,
    name: 'Cômoda/Penteadeira',
    size: 0.40,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 22,
    name: 'Mesa de Canto',
    size: 0.20,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 23,
    name: 'Guarda Roupa 2 Portas',
    size: 1.50,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 24,
    name: 'Guarda Roupa 3 Portas',
    size: 1.70,
    category: 'quarto',
    quantity: 0
  },
  {
    id: 25,
    name: "Armário Cozinha",
    size: 0.30,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 26,
    name: "Armário de Parede",
    size: 0.20,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 27,
    name: "Cadeirão",
    size: 0.20,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 28,
    name: "Coifa/Exaustor",
    size: 0.13,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 29,
    name: "Cooktop",
    size: 0.34,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 30,
    name: "Fogão 4 Bocas",
    size: 0.30,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 31,
    name: "Fogão 6 Bocas",
    size: 0.50,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 32,
    name: "Forno Elétrico",
    size: 0.20,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 33,
    name: "Freezer",
    size: 0.60,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 34,
    name: "Geladeira",
    size: 1.00,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 35,
    name: "Geladeira Duplex",
    size: 1.50,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 36,
    name: "Geladeira Side by Side",
    size: 1.16,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 37,
    name: "Máq. Lavar Louça",
    size: 0.50,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 38,
    name: "Mesa de Cozinha",
    size: 0.70,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 39,
    name: "Microondas",
    size: 0.10,
    category: 'cozinha',
    quantity: 0
  },
  {
    id: 40,
    name: "Gaveteiro",
    size: 0.14,
    category: 'escritorio',
    quantity: 0,
  },
  {
    id: 41,
    name: "Arquivo de Aço",
    size: 0.43,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 42,
    name: "Cadeira",
    size: 0.20,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 43,
    name: "Escrivaninha",
    size: 1.00,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 44,
    name: "Fax",
    size: 0.10,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 45,
    name: "Impressora",
    size: 0.30,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 46,
    name: "Máq. de Escrever",
    size: 0.20,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 47,
    name: "Mesa",
    size: 0.50,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 48,
    name: "Computador",
    size: 0.30,
    category: 'escritorio',
    quantity: 0
  },
  {
    id: 49,
    name: "Aparelho de Som",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 50,
    name: "Aquecedor",
    size: 0.20,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 51,
    name: "Aquecedor chão",
    size: 0.10,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 52,
    name: "Ar Cond. Split",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 53,
    name: "Aspirador de Pó",
    size: 0.20,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 54,
    name: "Balcão",
    size: 0.50,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 55,
    name: "Banco Piano",
    size: 0.20,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 56,
    name: "Banqueta Alta",
    size: 0.10,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 57,
    name: "Baú",
    size: 0.40,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 58,
    name: "Bicicleta",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 59,
    name: "Buffet Grande",
    size: 1.20,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 60,
    name: "Buffet Pequeno",
    size: 0.60,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 61,
    name: "Cadeira com Braço",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 62,
    name: "Cadeira de Balanço",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 63,
    name: "Cadeira de Massagem",
    size: 0.76,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 64,
    name: "Cadeira sem Braço",
    size: 0.20,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 65,
    name: "Enceradeira",
    size: 0.10,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 66,
    name: "Mala Grande",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 67,
    name: "Mala Pequena",
    size: 0.10,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 68,
    name: "Máq. Costura Pedal",
    size: 0.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 69,
    name: "Máq. Costura Portátil",
    size: 0.10,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 70,
    name: "Máquina de Lavar",
    size: 0.70,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 71,
    name: "Piano Cauda",
    size: 3.30,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 72,
    name: "TV Grande",
    size: 0.50,
    category: 'diversos',
    quantity: 0
  },
  {
    id: 73,
    name: "Caixa arquivo (36x13x24cm)",
    size: 0.01,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 74,
    name: "Caixa Box (27x34x40)",
    size: 0.04,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 75,
    name: "Caixa 1 (até 0,1m³)",
    size: 0.10,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 76,
    name: "Caixa 2 (0,11 a 0,2m³)",
    size: 0.20,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 77,
    name: "Caixa 3 (0,21 a 0,3m³)",
    size: 0.30,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 78,
    name: "Caixa 4 (0,31 a 0,4m³)",
    size: 0.40,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 79,
    name: "Caixa 5 (0,41 a 0,5m³)",
    size: 0.50,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 80,
    name: "Caixa 6 (0,51 a 0,6m³)",
    size: 0.60,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 81,
    name: "Caixa 7 (0,61 a 0,7m³)",
    size: 0.70,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 82,
    name: "Caixa 8 (0,71 a 0,8m³)",
    size: 0.80,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 83,
    name: "Caixa 9 (0,81 a 0,9m³)",
    size: 0.90,
    category: 'embalagens',
    quantity: 0
  },
  {
    id: 84,
    name: "Caixa 10 (0,91 a 1,0m³)",
    size: 1.00,
    category: 'embalagens',
    quantity: 0
  }
]
