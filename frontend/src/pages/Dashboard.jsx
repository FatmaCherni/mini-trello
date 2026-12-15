import { useDispatch, useSelector } from "react-redux";
import { logout } from "../store/authSlice";

export default function Dashboard() {
  const dispatch = useDispatch();
  const user = useSelector((s) => s.auth.user);

  return (
    <div style={{ padding: 24 }}>
      <h1>Bonjour {user?.name} 👋</h1>
      <p>Ici s'afficheront tes projets.</p>
      <button onClick={() => dispatch(logout())}>Se déconnecter</button>
    </div>
  );
}