import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { CheckCircle } from "lucide-react";

export default function Crops() {
  const crops = [
    {
      id: 1,
      name: "Maíz",
      image: "https://images.unsplash.com/photo-1631540158470-16d0c4225854?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3JuJTIwZmllbGQlMjBjcm9wc3xlbnwxfHx8fDE3NzU2MDU2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Soluciones nutricionales completas para maximizar el rendimiento del maíz",
      nutrients: ["Nitrógeno en etapa vegetativa", "Fósforo en siembra", "Potasio para llenado de grano"],
      products: ["Urea 46%", "DAP", "Cloruro de Potasio"],
    },
    {
      id: 2,
      name: "Trigo",
      image: "https://images.unsplash.com/photo-1721577756352-54505d771f0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aGVhdCUyMGZpZWxkJTIwYWdyaWN1bHR1cmV8ZW58MXx8fHwxNzc1NjA1NjY0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Programa de fertilización para alcanzar altos rendimientos y calidad panadera",
      nutrients: ["Nitrógeno fraccionado", "Fósforo de arranque", "Azufre para calidad"],
      products: ["Nitrato de Amonio", "Superfosfato Triple", "Sulfato de Amonio"],
    },
    {
      id: 3,
      name: "Soja",
      image: "https://images.unsplash.com/photo-1572457224112-06d191bb6d01?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3liZWFuJTIwZmllbGQlMjBjcm9wc3xlbnwxfHx8fDE3NzU2MDU2NjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Nutrición equilibrada para optimizar la fijación de nitrógeno y rendimiento",
      nutrients: ["Fósforo para nodulación", "Potasio para calidad", "Azufre y micronutrientes"],
      products: ["DAP", "Sulfato de Potasio", "Boro Soluble"],
    },
    {
      id: 4,
      name: "Hortalizas",
      image: "https://images.unsplash.com/photo-1758414076901-bb430a9a0beb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZWdldGFibGVzJTIwZmFybSUyMGZpZWxkfGVufDF8fHx8MTc3NTYwNTY2NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Fertilizantes especializados para cultivos hortícolas de alta demanda nutricional",
      nutrients: ["NPK balanceado", "Calcio para calidad", "Micronutrientes"],
      products: ["NPK 15-15-15", "Nitrato de Calcio", "Zinc Quelado"],
    },
    {
      id: 5,
      name: "Pasturas",
      image: "https://images.unsplash.com/photo-1651043501781-1dfea7a229c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmVlbiUyMGZlcnRpbGl6ZXIlMjBwbGFudHMlMjBhZ3JpY3VsdHVyZXxlbnwxfHx8fDE3NzU2MDU2NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Manejo nutricional para pasturas de alta producción y calidad forrajera",
      nutrients: ["Nitrógeno para rebrote", "Fósforo para implantación", "Azufre"],
      products: ["Urea 46%", "Fosfato Diamónico", "Compost Orgánico"],
    },
    {
      id: 6,
      name: "Cultivos Orgánicos",
      image: "https://images.unsplash.com/photo-1761839257144-297ce252742e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhZ3JpY3VsdHVyZSUyMHRlY2hub2xvZ3klMjBtb2Rlcm4lMjBmYXJtaW5nfGVufDF8fHx8MTc3NTYwNTY2Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      description: "Línea completa de fertilizantes orgánicos certificados para agricultura sostenible",
      nutrients: ["Materia orgánica", "Bioestimulantes", "Microbiología benéfica"],
      products: ["Compost Premium", "Humus de Lombriz", "Extractos naturales"],
    },
  ];

  return (
    <div className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Soluciones por Cultivo
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Programas de fertilización específicos diseñados para cada tipo de cultivo
          </p>
        </div>

        {/* Crops Grid */}
        <div className="space-y-12">
          {crops.map((crop, index) => (
            <div
              key={crop.id}
              className={`flex flex-col ${
                index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
              } gap-8 items-center bg-gray-50 rounded-xl overflow-hidden`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2 h-80">
                <ImageWithFallback
                  src={crop.image}
                  alt={crop.name}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 p-8">
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{crop.name}</h2>
                <p className="text-gray-600 mb-6">{crop.description}</p>

                <div className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Requerimientos Nutricionales:
                  </h3>
                  <ul className="space-y-2">
                    {crop.nutrients.map((nutrient, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{nutrient}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    Productos Recomendados:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {crop.products.map((product, idx) => (
                      <span
                        key={idx}
                        className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium"
                      >
                        {product}
                      </span>
                    ))}
                  </div>
                </div>

                <button className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  Solicitar Asesoramiento
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
