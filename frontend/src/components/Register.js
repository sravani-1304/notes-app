import API from "../services/api";
import "../styles.css";

export default function Register() {
  const register = async (e) => {
    e.preventDefault();
    const data = new FormData(e.target);

    await API.post("/auth/register", {
      name: data.get("name"),
      email: data.get("email"),
      password: data.get("password")
    });

    window.location = "/";
  };

  return (
    <div className="auth-container">
      <form className="auth-card" onSubmit={register}>
        <h2 className="auth-title">Create an account</h2>
        <p className="auth-subtitle">Start organizing your thoughts</p>

        <div className="input-group">
          <input name="name" placeholder="Full Name" />
        </div>

        <div className="input-group">
          <input name="email" placeholder="Email" />
        </div>

        <div className="input-group">
          <input type="password" name="password" placeholder="Password" />
        </div>

        <button className="btn-primary">Create account</button>
      </form>
    </div>
  );
}
