import { useForm } from "react-hook-form";
import { loginRequest } from "../api/auth.api";
import { useAuth } from "../hooks/useAuth";
import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import "../styles/login.css";

export const Login = () => {
  const { register, handleSubmit } = useForm();
  const { login } = useAuth();
  const navigate = useNavigate();

  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [transition, setTransition] = useState(false);
  const [started, setStarted] = useState(false);

  // 🔊 sonidos
  const playSound = (type) => {
    let url = "";

    if (type === "click") url = "/clic.mp3";
    if (type === "success") url = "/success.mp3";
    if (type === "error") url = "/error.mp3";
    if (type === "warp") url = "/clic.mp3"; // reutilizamos click como warp

    const audio = new Audio(url);
    audio.volume = 0.4;
    audio.play();
  };

  // 🔐 LOGIN
  const onSubmit = async (data) => {
    try {
      setError(null);
      setLoading(true);
      playSound("click");

      const res = await loginRequest(data);

      login(res);
      playSound("success");

      setTransition(true);

      setTimeout(() => {
        navigate("/chat");
      }, 1200);
    } catch (err) {
      setError(err.message);
      setLoading(false);
      playSound("error");
    }
  };

  // 🎮 START SCREEN
  if (!started) {
    return (
      <div className="start-screen" onClick={() => setStarted(true)}>
        <h1 className="press-start">PRESIONE PARA COMENZAR</h1>
      </div>
    );
  }

  // 🌌 transición manual a register (WARP EFFECT)
  const handleGoRegister = (e) => {
    e.preventDefault();

    playSound("warp");
    setTransition(true);

    setTimeout(() => {
      navigate("/register");
    }, 800);
  };

  return (
    <div
      className={`login-container ${loading ? "loading" : ""} ${
        transition ? "transition-out" : ""
      }`}
    >
      <div className="grid-bg"></div>

      <div className="sabito-character"></div>

      <h1 className="main-title">tutorIA</h1>
      <h2>Iniciar sesión</h2>

      <form onSubmit={handleSubmit(onSubmit)}>
        <input
          type="email"
          placeholder="Correo electrónico"
          {...register("email", { required: true })}
        />

        <input
          type="password"
          placeholder="Contraseña"
          {...register("password", { required: true })}
        />

        <button type="submit">Ingresar</button>
      </form>

      {error && <p className="error">{error}</p>}

      <p className="login-link">
        ¿No tienes cuenta?{" "}
        <a href="/register" onClick={handleGoRegister}>
          Regístrate
        </a>
      </p>
    </div>
  );
};