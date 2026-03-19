const skills = [
  "Infraestructura TI",
  "Gestión de incidencias",
  "Soporte técnico",
  "Seguridad informática",
  "Monitoreo de plataformas",
  "Sistemas operativos",
  "E-commerce",
  "E-learning",
];

export default function Skills() {
  return (
    <section className="py-16 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-semibold mb-10">Habilidades</h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div key={skill} className="bg-gray-800 p-4 rounded-xl text-center">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
