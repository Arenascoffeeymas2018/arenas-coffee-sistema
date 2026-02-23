import { useState, useMemo } from "react";

export default function SistemaEmpresarialAutonomo() {

  const businessName = "Arenas Coffee y Más";

  const config = {
    currency: "L.",
    whatsappNumber: "50400000000",
    allowOrdering: true,
    taxRate: 0.15
  };

  const [products] = useState([
    { id: 1, category: "Cafés Premium", name: "Ice Coffee Latte", price: 0, active: true },
    { id: 2, category: "Cafés Premium", name: "Moccacino Supreme", price: 0, active: true },
    { id: 3, category: "Pizzas Artesanales", name: "Pizza Jamón y Pepperoni", price: 0, active: true },
    { id: 4, category: "Granitas Naturales", name: "Granita Fresa", price: 0, active: true }
  ]);

  const activeProducts = useMemo(() => {
    return products.filter(p => p.active);
  }, [products]);

  const categories = useMemo(() => {
    return [...new Set(activeProducts.map(p => p.category))];
  }, [activeProducts]);

  const generateWhatsAppLink = (product) => {
    const message = `Hola, quiero ordenar ${product.name} - ${config.currency}${product.price}`;
    return `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">

      <header className="bg-black text-white text-center p-8 shadow-lg sticky top-0 z-50">
        <h1 className="text-4xl font-extrabold tracking-widest uppercase">
          {businessName}
        </h1>
        <p className="text-gray-400 mt-2">
          Sistema empresarial autónomo profesional
        </p>
      </header>

      <main className="max-w-6xl mx-auto p-8 space-y-16">
        {categories.map((category, index) => (
          <section key={index}>
            <h2 className="text-2xl font-bold border-b pb-2 mb-8">
              {category}
            </h2>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {activeProducts
                .filter(p => p.category === category)
                .map(product => (
                  <div
                    key={product.id}
                    className="bg-white border rounded-2xl p-6 shadow hover:shadow-xl transition flex flex-col justify-between"
                  >
                    <div>
                      <h3 className="text-xl font-bold">{product.name}</h3>

                      <p className="text-2xl font-extrabold mt-4">
                        {config.currency}{product.price}
                      </p>
                    </div>

                    {config.allowOrdering && (
                      <a
                        href={generateWhatsAppLink(product)}
                        className="mt-6 bg-green-600 hover:bg-green-700 text-white text-center py-2 rounded-xl font-semibold transition"
                      >
                        Ordenar por WhatsApp
                      </a>
                    )}
                  </div>
                ))}
            </div>
          </section>
        ))}
      </main>

      <footer className="bg-gray-900 text-white text-center p-12 mt-20">
        <p className="text-lg">
          Plataforma preparada para:
        </p>
        <p className="text-gray-400 mt-4">
          ✔ Base de datos real  
          ✔ Multi-sucursal  
          ✔ Panel administrativo  
          ✔ Actualización de precios  
        </p>
      </footer>

    </div>
  );
}