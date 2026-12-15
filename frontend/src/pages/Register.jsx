import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { register } from "../store/authSlice";

export default function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useSelector((s) => s.auth);
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(register(form));
    if (register.fulfilled.match(result)) navigate("/");
  };

  return (
    <form onSubmit={onSubmit} style={{ maxWidth: 360, margin: "80px auto", display: "grid", gap: 12 }}>
      <h1>Inscription</h1>
      <input name="name" placeholder="Nom" value={form.name} onChange={onChange} required minLength={2} />
      <input name="email" type="email" placeholder="Email" value={form.email} onChange={onChange} required />
      <input name="password" type="password" placeholder="Mot de passe (6 caractères min.)" value={form.password} onChange={onChange} required minLength={6} />
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      <button disabled={loading}>{loading ? "Création..." : "Créer mon compte"}</button>
      <p>Déjà inscrit ? <Link to="/login">Se connecter</Link></p>
    </form>
  );
}