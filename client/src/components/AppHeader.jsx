import { useUser } from "../contexts/UserContext";

function AppHeader() {
  /* ดึง userData จาก Context */
  const user = useUser();

  return (
    <div className="app-header-container">
      <h1 className="app-title">Products</h1>

      {/* แทน (x) ด้วย username จาก App */}
      <h2>สวัสดีคุณ ({user.username})</h2>
    </div>
  );
}

export default AppHeader;
