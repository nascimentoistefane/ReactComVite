export default function Contato() {
    return (
      <form style={styles.form}>
        <input type="text" placeholder="Nome" required />
        <input type="email" placeholder="Email" required />
        <textarea placeholder="Mensagem"></textarea>
        <button type="submit">Enviar</button>
      </form>
    );
  }
  
  const styles = {
    form: {
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      maxWidth: "400px",
    },
  };