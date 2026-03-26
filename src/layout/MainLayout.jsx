import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function MainLayout({ children }) {
  return (
    <div style={styles.container}>
      <Navbar />
      <main style={styles.main}>{children}</main>
      <Footer />
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
    backgroundColor: "#ffffff", 
  },
  main: {
    flex: 1,
    display: "flex",
    justifyContent: "flex-start", 
    alignItems: "center",
    padding: "20px",
  },
};