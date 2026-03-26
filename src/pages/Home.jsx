import Card from "../components/Card";

export default function Home() {
  return (
    <div style={styles.container}>
      <Card
        imagem="https://techrecomenda.com/wp-content/uploads/2025/01/Romantic-Crown-Mochila-de-Viagem-Expansivel-1-1-1536x1457.jpg"
        titulo="Mochila Executiva"
        descricao="Mochila elegante, ideal para laptop e uso diário."
      />
      <Card
        imagem="https://m.media-amazon.com/images/I/51JNhjr4McL._AC_SL1500_.jpg"
        titulo="Fones de Ouvido Wireless"
        descricao="Áudio cristalino, conforto prolongado e bateria duradoura."
      />
      <Card
        imagem="https://www.brindecef.com.br/wp-content/uploads/2022/03/Garrafa-Termica-450ml-personalizada.jpg"
        titulo="Garrafa Térmica"
        descricao="Mantém sua bebida quente ou fria por horas."
      />
      <Card
        imagem="https://a-static.mlcdn.com.br/800x560/relogio-minimalista-masculino-preto-saint-germain-houston-full-black-40mm-geral/saintgermainoficial/hfb40/aab5590a19e0e466ce4e74519500a112.jpeg"
        titulo="Relógio Minimalista"
        descricao="Design elegante e moderno, perfeito para qualquer ocasião."
      />
      <Card
        imagem="https://static.sillaoficina365.es/82559/cadeira-de-escritorio-ergonomica-com-apoio-para-os-pes-balance-pro-bracos-3d.jpg"
        titulo="Cadeira Ergonômica"
        descricao="Conforto prolongado e suporte ideal para home office."
      />
      <Card
        imagem="https://images.tcdn.com.br/img/img_prod/1142784/luminaria_de_mesa_led_1637_1_c6c594ff0b0f3602c440422144753552.jpg"
        titulo="Luminária de Mesa"
        descricao="Iluminação ajustável, perfeita para leitura ou estudo."
      />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: "20px",
    width: "100%",
  },
};