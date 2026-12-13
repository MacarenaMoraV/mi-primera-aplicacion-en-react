import golondrinaImage from './assets/Golondrina.png'

function Card() {
  return (
    <section className="card">
      <img
        src={golondrinaImage}
        alt="Ilustración de una golondrina"
        className="card-image"
      />

      <h1>Bienvenido a mi aplicación</h1>

      <p>
        Este es mi primer proyecto utilizando React.
        Aprendiendo a crear interfaces interactivas.
      </p>
    </section>
  )
}

export default Card