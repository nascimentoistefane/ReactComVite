export default function Card({ imagem, titulo, descricao }) {
    return (
      <div style={styles.card}>
        <img src={imagem} alt={titulo} style={styles.img} />
        <h3 style={styles.title}>{titulo}</h3>
        <p style={styles.desc}>{descricao}</p>
      </div>
    );
  }
  
  const styles = {
    card: {
      backgroundColor: "#f5f5f5", 
      border: "1px solid #ddd",
      borderRadius: "8px",
      padding: "10px",
      width: "250px",
      textAlign: "center",
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    },
    img: {
      width: "100%",
      borderRadius: "5px",
    },
    title: {
      color: "#111111", 
      margin: "10px 0 5px",
    },
    desc: {
      color: "#333333", 
      fontSize: "14px",
    },
  };