// Three rings of gold petals behind the text. Each ring is its own <svg> so the GPU can turn it.
const rings = [[12, 22, 46, 9], [16, 48, 72, 10], [24, 74, 96, 9]]

export default function Mandala() {
  return (
    <div className="mandala" aria-hidden="true">
      {rings.map(([count, from, to, w]) => (
        <svg key={count} viewBox="-100 -100 200 200">
          {Array.from({ length: count }, (_, i) => (
            <path key={i} transform={`rotate(${(360 / count) * i})`}
              d={`M0 ${-from}C${w} ${-from - 6} ${w} ${-to + 10} 0 ${-to}C${-w} ${-to + 10} ${-w} ${-from - 6} 0 ${-from}`} />
          ))}
        </svg>
      ))}
    </div>
  )
}
