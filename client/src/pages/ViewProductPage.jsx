import { useNavigate } from "react-router-dom";

import { useUser } from "../contexts/UserContext";

function ViewProductPage() {
  const navigate = useNavigate();

 
  const user = useUser();

  return (
    <div>
      <h1>View Product Page</h1>

      <div className="view-product-container">
        <h2>Product Title</h2>
        <p>Content</p>
      </div>

      <div className="product-promotion-box">
        {/* แทน (x) ด้วย level จาก App */}
        <h2>
          คุณคือสมาชิกในระดับ ({user.level}) ดังนั้นคุณได้สิทธิพิเศษลด
          50%
        </h2>

        <button onClick={() => alert("🥳🥳🥳🥳")}>
          กดรับสิทธิ
        </button>
      </div>

      <button onClick={() => navigate("/")}>
        Back to Home
      </button>
    </div>
  );
}

export default ViewProductPage;
