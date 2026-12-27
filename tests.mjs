import test from 'node:test';
import assert from 'node:assert/strict';
import { menu, goals, rank, totals, shopping } from './src/model.ts';
const start = menu.map((a) => a[0]);
test('Las tres prioridades cambian la primera sugerencia de comida', () => {
  assert.deepEqual(
    goals.map((g) => rank(1, g, false)[0].d.name),
    ['Bowl mediterráneo', 'Arroz con salmón', 'Cuscús al limón'],
  );
});
test('Las 18 combinaciones ofrecen resultados ordenados y acotados', () => {
  for (const slot of menu.keys())
    for (const goal of goals)
      for (const veg of [true, false]) {
        const results = rank(slot, goal, veg);
        assert(results.length > 0);
        results.forEach(({ score, d }, i) => {
          assert(!veg || d.plants);
          assert(score >= 0 && score <= 1);
          if (i) assert(score <= results[i - 1].score);
        });
      }
});
test('El menú suma energía y nutrientes', () => {
  assert.deepEqual(totals(start), { calories: 1558, protein: 78, carbs: 190, fat: 54 });
  assert.equal(totals([start[0], menu[1][1], start[2]]).calories, 1581);
});
test('Al sustituir un plato no se duplican ingredientes ni quedan los anteriores', () => {
  const list = shopping([start[0], menu[1][1], start[2]]);
  assert.equal(list.filter((x) => x === 'Arroz').length, 1);
  assert(list.includes('Salmón') && !list.includes('Quinoa'));
});
test('Cada plato tiene valores coherentes', () => {
  for (const d of menu.flat()) {
    assert.equal(d.calories, d.protein * 4 + d.fat * 9 + d.carbs * 4);
    assert(d.ingredients.length > 0 && d.minutes > 0);
  }
});
