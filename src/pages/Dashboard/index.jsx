import { useNavigate } from "react-router-dom"

export default function Dashboard() {
  const navigate = useNavigate()

  function logout() {
    localStorage.removeItem("logado")
    navigate("/")
  }

  return (
    <div style={{ padding: "40px" }}>
      <h1>Dashboard</h1>
      <p>Saldo disponível: R$ 5.000,00</p>

      <button onClick={() => navigate("/transfer")}>
        Fazer Transferência
      </button>

      <br /><br />

      <button onClick={logout}>
        Sair
      </button>
    </div>
  )
}