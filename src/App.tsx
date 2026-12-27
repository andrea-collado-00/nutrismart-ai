import { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Leaf,
  ShoppingBasket,
  LayoutDashboard,
  RotateCcw,
  Sparkles,
  ArrowRight,
  Check,
  Clock3,
  ShieldCheck,
  ChevronRight,
  X,
  SlidersHorizontal,
} from 'lucide-react';
import {
  slots,
  goals,
  menu,
  shopping,
  rank,
  targets,
  totals,
  type Goal,
  type Dish,
} from './model.ts';
import { Plate } from './Plate.tsx';

function App() {
  const [goal, choose] = useState<Goal>('Equilibrado');
  const [veg, filter] = useState(false);
  const [plan, update] = useState(menu.map((a) => a[0]));
  const [list, show] = useState(false);
  const [checked, mark] = useState<string[]>([]);
  const [slot, edit] = useState(1);
  const [expanded, toggle] = useState(false);
  const nutrients = totals(plan),
    items = shopping(plan);
  const alternatives = rank(slot, goal, veg);
  const best = alternatives[0].d;
  const done = items.filter((x) => checked.includes(x)).length;
  const apply = (d: Dish) => {
    update(plan.map((p, i) => (slot === i ? d : p)));
    toggle(false);
  };
  const reset = () => {
    choose('Equilibrado');
    filter(false);
    update(menu.map((a) => a[0]));
    show(false);
    mark([]);
    edit(1);
    toggle(false);
  };
  const reason =
    goal === 'Poco tiempo'
      ? 'El tiempo de preparación pesa un 85 %.'
      : goal === 'Más proteína'
        ? 'La proteína pesa un 85 %.'
        : 'La cercanía a la energía de referencia pesa un 80 %.';
  return (
    <>
      <header>
        <nav>
          <strong>
            <Leaf size={24} />
            NutriSmart <em>AI</em>
          </strong>
          <div className="tabs">
            <button aria-pressed={!list} onClick={() => show(false)}>
              <LayoutDashboard />
              Mi menú
            </button>
            <button aria-pressed={list} onClick={() => show(true)}>
              <ShoppingBasket />
              Compra · {items.length}
            </button>
          </div>
          <button className="reset" onClick={reset}>
            <RotateCcw />
            Reiniciar
          </button>
        </nav>
      </header>
      <section>
        <div className="title">
          <div>
            <small>DEMO INTERACTIVA</small>
            <h1>{list ? 'Lista de compra' : 'Tu menú del día'}</h1>
          </div>
          <span className="safe">
            <ShieldCheck />
            Datos ficticios · Sin conexión
          </span>
        </div>
        {!list ? (
          <>
            <div className="grid">
              <article className="summary">
                <h2>Resumen nutricional</h2>
                <div className="metrics">
                  <div className="ring">
                    <svg viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="52" stroke="#edf0e9" />
                      <circle
                        cx="60"
                        cy="60"
                        r="52"
                        stroke="#17785c"
                        pathLength="100"
                        strokeDasharray={Math.min(100, nutrients.calories / 20) + ' 100'}
                        strokeLinecap="round"
                      />
                    </svg>
                    <b>{nutrients.calories}</b>
                    <span>de 2000 kcal</span>
                  </div>
                  <div className="bars">
                    {(['protein', 'carbs', 'fat'] as const).map((key, i) => (
                      <div key={key}>
                        <div>
                          {['Proteínas', 'Carbohidratos', 'Grasas'][i]}{' '}
                          <b>{nutrients[key]} g</b>
                        </div>
                        <progress value={nutrients[key]} max={targets[key]} />
                      </div>
                    ))}
                  </div>
                </div>
                <p>Referencias simuladas para comparar menús.</p>
              </article>
              <article className="hero">
                <Plate kind={best.kind} />
                <div className="copy">
                  <small>
                    <Sparkles />
                    SUGERENCIA · {slots[slot].toUpperCase()}
                  </small>
                  <h2>{best.name}</h2>
                  <p>
                    <Clock3 />
                    {best.minutes} min · {best.calories} kcal
                  </p>
                  <button
                    className="primary"
                    onClick={() => toggle(!expanded)}
                    aria-expanded={expanded}
                  >
                    {expanded ? 'Cerrar opciones' : 'Comparar platos'}{' '}
                    {expanded ? <X /> : <ArrowRight />}
                  </button>
                </div>
              </article>
            </div>
            <div className="prefs">
              <strong>
                <SlidersHorizontal />
                Prioridad
              </strong>
              {goals.map((g) => (
                <button key={g} aria-pressed={goal === g} onClick={() => choose(g)}>
                  {g}
                </button>
              ))}
              <label>
                <input type="checkbox" checked={veg} onChange={() => filter(!veg)} />
                Sugerencias vegetales
              </label>
            </div>
            {expanded && (
              <article className="compare">
                <h2>Alternativas · {slots[slot]}</h2>
                <p>{reason} La puntuación ordena las opciones según tus filtros.</p>
                {alternatives.map(({ d, score }) => (
                  <div className="option" key={d.name}>
                    <div>
                      <strong>{d.name}</strong>
                      <p>{d.ingredients.join(' · ')}</p>
                    </div>
                    <span>
                      {d.minutes} min · {d.protein} g proteína · {d.calories} kcal
                    </span>
                    <b>{Math.round(score * 100)}/100</b>
                    <button
                      className="primary"
                      disabled={plan[slot] === d}
                      onClick={() => apply(d)}
                    >
                      {plan[slot] === d ? 'En tu menú' : 'Elegir'}
                    </button>
                  </div>
                ))}
              </article>
            )}
            <div className="row">
              <h2>Platos del día</h2>
              <button onClick={() => show(true)}>
                Ver lista de compra <ArrowRight />
              </button>
            </div>
            <div className="cards">
              {plan.map((d, i) => (
                <button
                  className="card"
                  key={i}
                  aria-pressed={slot === i}
                  onClick={() => {
                    edit(i);
                    toggle(true);
                  }}
                >
                  <Plate kind={d.kind} />
                  <div>
                    <small>{slots[i].toUpperCase()}</small>
                    <b>{d.name}</b>
                    <span>
                      {d.calories} kcal · {d.minutes} min
                    </span>
                  </div>
                  <ChevronRight />
                </button>
              ))}
            </div>
            <details>
              <summary>¿Cómo se eligen las sugerencias?</summary>
              <p>
                El filtro vegetal solo afecta a las alternativas. El menú cambia al pulsar
                «Elegir». El motor local suma tres puntuaciones de energía, proteína y rapidez.
                Sus pesos son 80/5/15, 10/85/5 o 10/5/85 según la prioridad. No usa IA
                generativa. Las ilustraciones son decorativas.
              </p>
            </details>
          </>
        ) : (
          <article>
            <div className="row">
              <h2>
                {done} de {items.length} ingredientes
              </h2>
              <button onClick={() => show(false)}>
                Volver al menú <ArrowRight />
              </button>
            </div>
            <progress max={items.length} value={done} />
            <div className="shopping">
              {items.map((x) => (
                <label key={x}>
                  <input
                    type="checkbox"
                    checked={checked.includes(x)}
                    onChange={() =>
                      mark(
                        checked.includes(x) ? checked.filter((k) => k !== x) : [...checked, x],
                      )
                    }
                  />
                  {x}
                </label>
              ))}
            </div>
            {done === items.length && (
              <strong>
                <Check />
                Lista completada
              </strong>
            )}
          </article>
        )}
        <footer>
          Ejemplo educativo con valores simulados. No ofrece asesoramiento nutricional. Al
          recargar se reinicia la sesión.
        </footer>
      </section>
    </>
  );
}
createRoot(document.getElementById('root')!).render(<App />);
