function Footer() {
  const sections = [
    {
      title: "Comprar e Saber Mais",
      links: [
        "iPhone 17 Pro",
        "iPhone 17 Pro Max",
        "Comparar modelos",
        "Acessorios",
      ],
    },
    {
      title: "Especificações",
      links: ["Caracteristicas tecnicas", "Câmera", "Bateria", "Display"],
    },
    {
      title: "Suporte",
      links: ["Suporte ao iPhone", "AppleCare+", "iOS 19", "Contato"],
    },
    {
      title: "Apple",
      links: ["Sobre a Apple", "Newsroom", "Privacidade", "Carreiras"],
    },
  ];

  const buttonLinks = ["Politica de Privacidade", "Termos de Uso", "Vendas"];

  return (
    <footer className="bg-gray-800 border-t border-gray-800">
      <div className="max-w-7xl max-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {sections.map((sections, index) => (
            <div key={index}>
              <h4 className="font-semibold mb-4">{sections.title} </h4>
              <ul className="space-y-2 text-sm text-gray-400">
                {sections.links.map((links, linkIndex) => (
                  <li key={linkIndex}>
                    <a
                      href="#"
                      className="hover:text-white cursor-pointer transition-all duration-300"
                    >
                      {links}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-gray-800 pt-6">
          <div className="flex flex-col md:flex-row justify-between item-center gap-4">
            <p>Copyright Apple Inc. Todos os direitos reservados. </p>
            <div className="flex gap-6 text-md text-gray-400">
              {buttonLinks.map((link, index) => (
                <a
                  href="#"
                  key={index}
                  className="hover:text-white transition-all duration-300"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
          <p className="text-xs text-gray-500 mt-6">
            Site criado para fins educacionais - Aula do Youtube
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
