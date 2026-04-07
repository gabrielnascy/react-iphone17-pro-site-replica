function Highlights() {
  return (
    <section className="bg-black py-20 px-6 grid" id="design">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold mb-4">Design Revolucionário</h2>
          <p className="text-xl text-gray-400">
            Cada detalhe foi pensando para criar a melhor experiência
          </p>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-16">
          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2xl mb-4"
              src="../../images/highlights_design.jpg"
              alt="titanio premium"
            />

            <h3 className="font-bold mb-2 text-3xl">Titanio Premium</h3>
            <p className="text-gray-300">
              Estrutura em titânio de grau aeroespacial. O smarthphone mais
              forte e mais leve.
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-8">
            <img
              className="w-full rounded-2xl mb-4"
              src="../../images/ios-highlights.jpg"
              alt="ios highlight"
            />
            <h3 className="font-bold mb-2 text-3xl">iOS 26</h3>
            <p className="text-gray-300">
              O sistema operacional mais avançado do mundo com IA integrada.
            </p>
          </div>

          <div className="bg-gray-900 rounded-3xl p-12 mb-16" id="performance">
            <h3 className="text-4xl font-bold mb-6 text-gradient">A18 Pro</h3>
            <p className="text-gray-300 mb-6">
              O chip mais poderoso em um smarthphone
            </p>
            <img
              className="w-full rounded-2xl mb-4"
              src="../../images/iphone17pro.jpg"
              alt=""
            />

            <ul className="space-y-3 text-gray-300">
              <li>CPU 20% mais rápido</li>
              <li>GPU 25% mais eficiente</li>
              <li>Neural Engine com 16 núcleo</li>
              <li>Ray Tracing acelerado por hardware</li>
            </ul>
          </div>
        </div>

        <div className="text-center" id="camera">
          <h3 className="text-4xl font-bold mb-10">
            Sistema de camera Pro avançado
          </h3>

          <div className="grid grid-cols-3 gap-6">
            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-4">48MP</div>
              <h4 className="text-xl font-semibold mb-2">Principal</h4>
              <p className="text-gray-400">
                Sensor quad-pixel com foco automatico
              </p>
            </div>
            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-orange-500 mb-4">
                12MP
              </div>
              <h4 className="text-xl font-semibold mb-2">Ultrawide</h4>
              <p className="text-gray-400">
                Campo de visão de 120 graus com modo noturno
              </p>
            </div>

            <div className="bg-gray-900 rounded-2xl p-8 hover:scale-105 transition-all duration-300">
              <div className="text-4xl font-bold text-blue-600 mb-4">12MP</div>
              <h4 className="text-xl font-semibold mb-2">Telefoto 5x</h4>
              <p className="text-gray-400">
                Zoom optico de 5x com estabilização
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Highlights;
