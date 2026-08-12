const PARTICLES = Array.from({ length: 6 }, (_, index) => ({
  id: index,
  left: `${12 + ((index * 23) % 78)}%`,
  top: `${14 + ((index * 29) % 70)}%`,
  delay: `${index * -1.7}s`,
}))

export default function Ambient() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="temple-halo" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      {PARTICLES.map((particle) => (
        <span
          key={particle.id}
          className="particle"
          style={{ left: particle.left, top: particle.top, animationDelay: particle.delay }}
        />
      ))}
    </div>
  )
}
