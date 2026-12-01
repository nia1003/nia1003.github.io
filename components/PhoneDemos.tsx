// Silent, looping screen recordings shown inside phone frames.
export default function PhoneDemos({ phones }: { phones: { src: string; poster: string; label: string }[] }) {
  return (
    <div className="phone-demos">
      {phones.map(p => (
        <figure key={p.src} className="phone">
          <div className="phone-body">
            <video src={p.src} poster={p.poster} autoPlay muted loop playsInline preload="metadata" aria-label={p.label} />
          </div>
          <figcaption>{p.label}</figcaption>
        </figure>
      ))}
    </div>
  )
}
