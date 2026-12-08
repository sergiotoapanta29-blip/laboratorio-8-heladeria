export default function About() {
    return (
        <section id="nosotros" className="about">
            <h2>Sobre Nosotros</h2>
            <p>
                En <strong>Heladería Sergio</strong> creemos que un buen helado puede
                alegrar cualquier día. Desde 2020 preparamos recetas tradicionales sin
                conservantes artificiales.
            </p>
    <div className="cards">
        <div className="card">
            <h3>Fruta Fresca</h3>
            <p>Seleccionamos ingredientes naturales directamente de productores locales.</p>
        </div>
        <div className="card">
            <h3>Sabores Únicos</h3>
            <p>Desde el clásico chocolate belga hasta maracuyá con menta.</p>
        </div>
        <div className="card">
            <h3>Hecho con Cariño</h3>
            <p>Cada helado se prepara a diario en pequeños lotes.</p>
        </div>
    </div>
    </section>
  );
}