import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { logout } from "../store/authSlice";
import { fetchProjects, createProject } from "../store/projectsSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);
  const { items, loading, error } = useSelector((s) => s.projects);
  const [form, setForm] = useState({ name: "", description: "" });

  useEffect(() => {
    dispatch(fetchProjects());
  }, [dispatch]);

  const onSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(createProject(form));
    if (createProject.fulfilled.match(result)) setForm({ name: "", description: "" });
  };

  return (
    <div style={{ maxWidth: 720, margin: "0 auto", padding: 24 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Bonjour {user?.name} 👋</h1>
        <button onClick={() => dispatch(logout())}>Se déconnecter</button>
      </header>

      <form onSubmit={onSubmit} style={{ display: "grid", gap: 8, margin: "24px 0" }}>
        <h2>Nouveau projet</h2>
        <input
          placeholder="Nom du projet"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
          required
          minLength={2}
        />
        <input
          placeholder="Description (facultatif)"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <button>Créer</button>
      </form>

      <h2>Mes projets</h2>
      {loading && <p>Chargement...</p>}
      {error && <p style={{ color: "crimson" }}>{error}</p>}
      {!loading && items.length === 0 && <p>Aucun projet pour l'instant.</p>}
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 8 }}>
        {items.map((p) => (
          <li key={p.id} style={{ border: "1px solid #ccc", borderRadius: 8, padding: 12 }}>
            <Link to={`/projects/${p.id}`}>
              <strong>{p.name}</strong>
            </Link>
            {p.description && <p style={{ margin: "4px 0 0" }}>{p.description}</p>}
          </li>
        ))}
      </ul>
    </div>
  );
}