import { Container } from "@/components/Container";

export default function About() {
  return (
    <Container className="py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold mb-8 text-white">Sobre el Blog</h1>
        <div className="prose prose-invert prose-lg">
          <p>
            Bienvenido al blog de Métodos Numéricos. Este espacio está dedicado
            a explorar y explicar conceptos fundamentales de matemáticas y
            computación numérica.
          </p>
          <p>Aquí encontrarás artículos detallados sobre:</p>
          <ul>
            <li>Álgebra Lineal y Matrices</li>
            <li>Cálculo y Derivadas</li>
            <li>Sistemas de Ecuaciones</li>
            <li>Métodos de Aproximación</li>
            <li>Y mucho más...</li>
          </ul>
          <p>
            Nuestro objetivo es hacer que estos temas complejos sean accesibles
            y fáciles de entender para estudiantes y entusiastas de las
            matemáticas.
          </p>
        </div>
      </div>
    </Container>
  );
}
