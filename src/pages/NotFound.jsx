import { Header } from "../components/Header"

export function NotFound() {
  const styles = {
    textAlign: "center",
    heigt: "100%",
    marginTop: '100px',
  }
  return (
    <>
      <Header />
      <div style={styles}>
        <h2>404 Not Found</h2>
      </div>
    </>
  )
}
