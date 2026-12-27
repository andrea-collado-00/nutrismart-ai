// Catálogo sintético. Cada cantidad corresponde a una ración de demostración.
export interface MacroNutrients {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
}
export const slots = ['Desayuno', 'Comida', 'Cena'];
export const goals = ['Equilibrado', 'Más proteína', 'Poco tiempo'] as const;
export type Goal = (typeof goals)[number];
export type Dish = MacroNutrients & {
  name: string;
  minutes: number;
  plants: boolean;
  ingredients: string[];
  kind: string;
};
function dish(
  name: string,
  kind: string,
  minutes: number,
  plants: boolean,
  protein: number,
  carbs: number,
  fat: number,
  foods: string,
): Dish {
  return {
    name,
    kind,
    minutes,
    plants,
    protein,
    carbs,
    fat,
    calories: 4 * (protein + carbs) + 9 * fat,
    ingredients: foods.split(', '),
  };
}
export const menu: Dish[][] = [
  [
    dish(
      'Avena con frutos rojos',
      'berries',
      8,
      true,
      18,
      60,
      14,
      'Avena, Frambuesas, Almendras, Bebida de soja',
    ),
    dish(
      'Tostadas con huevo',
      'egg',
      12,
      false,
      28,
      44,
      16,
      'Pan integral, Huevos, Aguacate, Tomate',
    ),
    dish('Yogur de soja y mango', 'mango', 4, true, 16, 48, 12, 'Yogur de soja, Mango, Avena'),
  ],
  [
    dish(
      'Bowl mediterráneo',
      'bowl',
      18,
      true,
      26,
      78,
      22,
      'Quinoa, Garbanzos, Pepino, Tomate, Aguacate, Rúcula',
    ),
    dish(
      'Arroz con salmón',
      'salmon',
      25,
      false,
      46,
      66,
      21,
      'Arroz, Salmón, Pepino, Aguacate',
    ),
    dish('Cuscús al limón', 'lemon', 10, true, 19, 80, 16, 'Cuscús, Limón, Tomate, Pepino'),
    dish('Tofu con edamame', 'tofu', 22, true, 40, 58, 18, 'Tofu, Edamame, Arroz, Zanahoria'),
  ],
  [
    dish('Tofu y verduras', 'tofu', 20, true, 34, 52, 18, 'Tofu, Zanahoria, Brócoli, Arroz'),
    dish('Pollo con boniato', 'chicken', 26, false, 45, 54, 15, 'Pollo, Boniato, Rúcula'),
    dish(
      'Ensalada de lentejas',
      'bowl',
      9,
      true,
      22,
      52,
      14,
      'Lentejas, Tomate, Pepino, Rúcula',
    ),
  ],
];
export const targets: MacroNutrients = { calories: 2000, protein: 100, carbs: 250, fat: 67 };
export function totals(dishes: Dish[]): MacroNutrients {
  return dishes.reduce(
    (a, b) => ({
      calories: a.calories + b.calories,
      protein: a.protein + b.protein,
      carbs: a.carbs + b.carbs,
      fat: a.fat + b.fat,
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0 },
  );
}
export function shopping(dishes: Dish[]) {
  return [...new Set(dishes.flatMap((d) => d.ingredients))].sort((a, b) =>
    a.localeCompare(b, 'es'),
  );
}
// Puntuación multicriterio explícita. Filtramos antes de ordenar.
export function rank(slot: number, goal: Goal, plantOnly: boolean) {
  const pool = menu[slot].filter((d) => !plantOnly || d.plants);
  const weights = {
    Equilibrado: [0.8, 0.05, 0.15],
    'Más proteína': [0.1, 0.85, 0.05],
    'Poco tiempo': [0.1, 0.05, 0.85],
  }[goal];
  return pool
    .map((d) => {
      const ref = [440, 600, 500][slot];
      const features = [
        Math.max(0, 1 - Math.abs(d.calories - ref) / ref),
        d.protein / 50,
        1 - d.minutes / 30,
      ];
      const score = features.reduce((sum, v, i) => sum + v * weights[i], 0);
      return { d, score };
    })
    .sort((a, b) => b.score - a.score);
}
