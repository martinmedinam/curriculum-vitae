export default function Hero() {
  return (
    <section className="text-center py-20 px-6">
      <h1 className="text-5xl font-bold">Martin Alonso Medina</h1>

      <p className="text-xl text-gray-400 mt-3">
        Coordinador TI | Ingeniero de Sistemas
      </p>

      <p className="mt-4 text-gray-500">
        +3 años liderando soporte, infraestructura y operaciones tecnológicas
      </p>

      <div className="mt-6 flex justify-center gap-4">
        <a
          href="mailto:martomedina.mm@gmail.com"
          className="bg-green-600 px-6 py-2 rounded-xl hover:bg-green-700"
        >
          Contactar
        </a>

        <a
          href="https://www.linkedin.com/in/martin-medina-m"
          target="_blank"
          className="border border-gray-600 px-6 py-2 rounded-xl hover:bg-gray-800"
        >
          LinkedIn
        </a>
      </div>
    </section>
  );
}
