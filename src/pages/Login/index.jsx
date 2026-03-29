import { useNavigate } from "react-router-dom"
import "./style.css"

export default function Login() {
  const navigate = useNavigate()

  function handleLogin() {
    localStorage.setItem("logado", "true")
    navigate("/dashboard")
  }

  return (
    <div className="container">
      <div className="card">
        <h1>Onda Finance</h1>
        <p>Bem-vindo</p>

        <button onClick={handleLogin}>
          Entrar
        </button>
      </div>
    </div>
  )
}