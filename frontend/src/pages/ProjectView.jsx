import { useCallback, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import api from "../api/client";

export default function ProjectView() {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [error, setError] = useState(null);
  const [listTitle, setListTitle] = useState("");
  const [taskTitles, setTaskTitles] = useState({});

  const load = useCallback(async () => {
    try {
      const { data } = await api.get(`/projects/${id}`);
      setProject(data);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
  }, [id]);

 useEffect(() => {
  let cancelled = false;
  api
    .get(`/projects/${id}`)
    .then(({ data }) => {
      if (!cancelled) setProject(data);
    })
    .catch((err) => {
      if (!cancelled) setError(err.response?.data?.message || err.message);
    });
  return () => {
    cancelled = true;
  };
}, [id]);

  const addList = async (e) => {
    e.preventDefault();
    await api.post(`/projects/${id}/lists`, { title: listTitle });
    setListTitle("");
    load();
  };

  const addTask = async (e, listId) => {
    e.preventDefault();
    await api.post(`/lists/${listId}/tasks`, { title: taskTitles[listId] });
    setTaskTitles({ ...taskTitles, [listId]: "" });
    load();
  };

  const deleteTask = async (taskId) => {
    await api.delete(`/tasks/${taskId}`);
    load();
  };

  if (error) return <p style={{ color: "crimson", padding: 24 }}>{error}</p>;
  if (!project) return <p style={{ padding: 24 }}>Chargement...</p>;

  return (
    <div style={{ padding: 24 }}>
      <Link to="/">← Retour aux projets</Link>
      <h1>{project.name}</h1>

      <div style={{ display: "flex", gap: 16, alignItems: "flex-start", overflowX: "auto" }}>
        {project.lists.map((list) => (
          <div key={list.id} style={{ minWidth: 260, border: "1px solid #ccc", borderRadius: 8, padding: 12 }}>
            <h3>{list.title}</h3>
            <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: 6 }}>
              {list.tasks.map((t) => (
                <li key={t.id} style={{ border: "1px solid #ddd", borderRadius: 6, padding: 8, display: "flex", justifyContent: "space-between" }}>
                  <span>{t.title}</span>
                  <button onClick={() => deleteTask(t.id)}>×</button>
                </li>
              ))}
            </ul>
            <form onSubmit={(e) => addTask(e, list.id)} style={{ display: "grid", gap: 4 }}>
              <input
                placeholder="Nouvelle tâche"
                value={taskTitles[list.id] || ""}
                onChange={(e) => setTaskTitles({ ...taskTitles, [list.id]: e.target.value })}
                required
              />
              <button>Ajouter</button>
            </form>
          </div>
        ))}

        <form onSubmit={addList} style={{ minWidth: 220, display: "grid", gap: 4 }}>
          <input placeholder="Nouvelle liste" value={listTitle} onChange={(e) => setListTitle(e.target.value)} required />
          <button>Ajouter une liste</button>
        </form>
      </div>
    </div>
  );
}