export default function Footer() {
    return (
      <footer style={styles.footer}>
        <p>© 2026 Minha Empresa. Todos os direitos reservados.</p>
      </footer>
    );
  }
  
  const styles = {
    footer: {
      textAlign: "center",
      padding: "15px",
      backgroundColor: "#e0e0e0", 
      color: "#111111",
      marginTop: "auto",
    },
  };