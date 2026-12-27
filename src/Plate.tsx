import { useId } from 'react';

const series = (n: number) => Array.from({ length: n }, (_, i) => i);
export function Plate({ kind }: { kind: string }) {
  const id = useId().replace(/:/g, '');
  const berry = kind === 'berries' || kind === 'mango';
  const cubes = ['tofu', 'salmon', 'chicken', 'mango'].includes(kind);
  const cubeColor = kind === 'salmon' ? '#ff8d65' : kind === 'mango' ? '#ffc135' : '#eebb6f';
  const seed = (i: number) => Math.sin(i * 1337) * 0.5 + 0.5;
  return (
    <svg viewBox="0 0 320 320" aria-hidden="true" className="plate">
      <defs>
        <linearGradient id={id + 'rim'} x2=".8" y2="1">
          <stop stopColor="#fffef5" />
          <stop offset="1" stopColor="#e9ddc9" />
        </linearGradient>
        <radialGradient id={id + 'fruit'} cx=".3" cy=".2" r=".9">
          <stop stopColor={berry ? '#ed6783' : '#ff8c56'} />
          <stop offset="1" stopColor={berry ? '#ab2148' : '#cf391d'} />
        </radialGradient>
        <clipPath id={id + 'clip'}>
          <circle cx="160" cy="160" r="127" />
        </clipPath>
      </defs>
      <circle cx="160" cy="160" r="148" fill={'url(#' + id + 'rim)'} />
      <circle cx="160" cy="160" r="135" fill="#dbd0b6" stroke="white" strokeWidth="2" />
      <g clipPath={'url(#' + id + 'clip)'}>
        <circle cx="160" cy="160" r="128" fill={berry ? '#f7ebdc' : '#d7ad6c'} />
        {series(500).map((i) => (
          <ellipse
            key={i}
            cx={24 + 270 * seed(i)}
            cy={24 + 270 * seed(i + 563)}
            rx="3.6"
            ry="2.4"
            fill={['#ffe2a5', '#ffefcc', '#bb8c51'][i % 3]}
          />
        ))}
        {!berry &&
          series(16).map((i) => (
            <g key={i} transform={'rotate(' + (i * 15 - 95) + ' 160 160)'}>
              <path
                d="M160 163Q96 100 161 20Q220 66 160 163"
                fill={['#357945', '#214f38', '#639e3e', '#419255'][i % 4]}
              />
              <path
                d="M160 155 Q144 98 161 32 M154 92l-19 -22M154 108l26 -24"
                stroke="#abd475"
                fill="none"
                strokeWidth="2"
              />
            </g>
          ))}
        {series(26).map((i) => (
          <circle
            key={i}
            cx={188 + 91 * seed(i + 20)}
            cy={132 + 97 * seed(i + 98)}
            r={10 + (i % 4)}
            fill={berry ? '#35416b' : '#f1bd57'}
            stroke={berry ? '#615a8a' : '#cc8437'}
            strokeWidth="2"
          />
        ))}
        {series(8).map((i) => (
          <g
            key={i}
            transform={
              'translate(' +
              (64 + (i % 3) * 33) +
              ' ' +
              (94 + Math.floor(i / 3) * 36) +
              ') rotate(' +
              i * 57 +
              ')'
            }
          >
            <circle r="23" fill={'url(#' + id + 'fruit)'} />
            <circle r="17" stroke="#ffb28e" strokeWidth="2" fill="none" />
            {series(5).map((j) => (
              <ellipse
                key={j}
                cy="-10"
                rx="2"
                ry="4"
                fill="#ffe1a0"
                transform={'rotate(' + j * 72 + ')'}
              />
            ))}
          </g>
        ))}
        {cubes
          ? series(9).map((i) => (
              <g
                key={i}
                transform={
                  'translate(' +
                  (145 + (i % 3) * 37) +
                  ' ' +
                  (69 + Math.floor(i / 3) * 35) +
                  ') rotate(' +
                  (((i * 67) % 40) - 20) +
                  ')'
                }
              >
                <rect width="38" height="38" rx="7" fill="#ab6736" />
                <rect
                  width="35"
                  height="32"
                  rx="6"
                  fill={cubeColor}
                  stroke="#ffe2a0"
                  strokeWidth="3"
                />
                <path d="M5 10H30M5 21H30" stroke="#ad6b35" strokeWidth="3" />
              </g>
            ))
          : series(6).map((i) => (
              <path
                key={i}
                d="M144 74 Q225 32 247 128 Q199 67 144 87Z"
                transform={'translate(' + -i * 4 + ' ' + i * 14 + ')'}
                fill={berry ? '#ffe09b' : '#bcd957'}
                stroke={berry ? '#dbac4f' : '#649836'}
                strokeWidth="3"
              />
            ))}
        {series(5).map((i) => (
          <g
            key={i}
            transform={
              'translate(' + (70 + i * 26) + ' ' + (201 + i * 10) + ') rotate(' + i * 27 + ')'
            }
          >
            <circle r="31" fill={berry ? '#eed799' : '#277452'} />
            <circle r="26" fill={berry ? '#fff0c8' : '#c6e899'} />
            {series(3).map((j) => (
              <ellipse
                key={j}
                ry="9"
                rx="4"
                cy="-12"
                fill={berry ? '#e1ba76' : '#82b260'}
                transform={'rotate(' + 120 * j + ')'}
              />
            ))}
          </g>
        ))}
        {kind === 'egg' && (
          <>
            <ellipse cx="176" cy="154" rx="75" ry="64" fill="#fffdf4" />
            <circle cx="181" cy="147" r="36" fill="#ffb41c" />
          </>
        )}
        {series(39).map((i) => (
          <ellipse
            key={i}
            cx={90 + 143 * seed(i + 7)}
            cy={79 + 130 * seed(i + 76)}
            rx="3"
            ry="1.7"
            fill={i % 3 ? '#fff9cf' : '#482f21'}
          />
        ))}
      </g>
    </svg>
  );
}
