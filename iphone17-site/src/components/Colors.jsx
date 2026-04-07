import { useState } from "react";

function Colors() {
  const [selectedColor, setSelectedColor] = useState("blue");
  const colors = [
    {
      id: "blue",
      name: "Titanio Azul",
      img: "../../images/blue_color.jpg",
      colorClass: "bg-blue-500",
    },
    {
      id: "silver",
      name: "Titanio Natural",
      img: "../../images/silver_color.jpg",
      colorClass: "bg-gray-500",
    },
    {
      id: "orange",
      name: "Titanio Laranja",
      img: "../../images/orange_color.jpg",
      colorClass: "bg-orange-500",
    },
  ];

  const models = [
    {
      name: "Pro Max",
      screen: "6.9 polegadas",
      storage: "256Gb, 512Gb ou 1TB",
      battery: "33h de vídeo",
      weight: "221g",
    },
    {
      name: "Pro",
      screen: "6.3 polegadas",
      storage: "128Gb, 256Gb ou 512Gb",
      battery: "29h de vídeo",
      weight: "199g",
    },
  ];

  return (
    <section id="colors" className="bg-black py-20 px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            Escolha sua cor
          </h2>
          <p className="text-gray-400">Quatro acabamentos em titanio lindos</p>
        </div>
        <div className="flex justify-center mb-12">
          <div className="relative w-full max-w-3xl">
            <div className="relative flex items-center justify-center min-h-4/12">
              <img
                className="max-w-full max-h-[600px] mx-auto transition-all duration-500"
                src={colors.find((colors) => colors.id === selectedColor).img}
              />
            </div>
            <div className="absolute bottom-8 left-0 right-0 text-center">
              <div className="px-8 py-4 rounded-full backdrop-blur-md bg-black/40 inline-block relative bottom-150 ">
                <h3 className="text-2xl font-semibold">
                  {
                    colors.find((colors) => colors.id === selectedColor).name
                  }{" "}
                </h3>
              </div>
            </div>

            <div className="flex justify-center items-center gap-4">
              {colors.map((colors) => (
                <button
                  key={colors.id}
                  onClick={() => setSelectedColor(colors.id)}
                  className={`relative transition-all duration-300 cursor-pointer`}
                >
                  <div
                    className={`w-12 h-12 rounded-full border-2 transition-all duration-300 relative top-20 ${colors.colorClass} ${selectedColor === colors.id ? "border-white" : "border-gray-600"}`}
                  ></div>
                </button>
              ))}
            </div>
            <div className="grid gap-8 mt-50 grid-cols-2">
              {models.map((models, index) => (
                <div
                  className="bg-gradient-to-br from-gray-900 to-transparent rounded-3xl p-8 border border-gray-800"
                  key={index}
                >
                  <div className=""> 📱</div>
                  <h3 className="text-2xl font-bold mb-3">{models.name} </h3>
                  <p className="text-gray-400 mb-4">{models.screen} </p>

                  <ul className="space-y-2 text-gray-300">
                    <li>{models.storage} </li>
                    <li>{models.battery} </li>
                    <li>{models.weight} </li>
                  </ul>
                </div>
              ))}
            </div>
            <div className="text-center mt-16">
              <button className="bg-blue-700 hover:bg-blue-800 text-white px-12 py-4 rounded-full text-lg font-medium transition-all duration-300 mb-2 hover:scale-105 shadow-md shadow-blue-500/50 cursor-pointer">
                Compre agora a partir de R$ 9.950,00
              </button>
              <p>Ou em até 12x de 758,28 sem juros</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Colors;
