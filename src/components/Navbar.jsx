export default function Navbar() {
    return (
      <nav style={styles.nav}>
        <a href="/" style={styles.link}>Home</a>
        <a href="/sobre" style={styles.link}>Sobre</a>
        <a href="/contato" style={styles.link}>Contato</a>
      </nav>
    );
  }
  
  const styles = {
    nav: {
      display: "flex",
      justifyContent: "center",
      gap: "20px",
      padding: "15px",
      backgroundColor: "#e0e0e0", 
      boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
    },
    link: {
      color: "#111111",
      textDecoration: "none",
      fontWeight: "bold",
    },
  };