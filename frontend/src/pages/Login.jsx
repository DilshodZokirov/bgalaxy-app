import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { api } from "../api/client";
import { useAuth } from "../hooks/useAuth";
import { getPendingInvite } from "../hooks/usePendingInvite";
import AuthOrbitShell from "../components/AuthOrbitShell";
import { AuthField } from "../components/AuthFields";
import AuthSocialRow from "../components/AuthSocialRow";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const res = await api.login({ email, password });
      login(res);
      const pendingInvite = getPendingInvite();
      navigate(pendingInvite ? `/invite/${pendingInvite}` : "/dashboard");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }


  function handleGoogleSuccess(res) {
    login(res);
    const pendingInvite = getPendingInvite();
    navigate(pendingInvite ? `/invite/${pendingInvite}` : "/dashboard");
  }

  return (
    <AuthOrbitShell
      title="Xush kelibsiz!"
      subtitle="Hisobingizga kiring va koinotingizni boshqaring"
      art="portal"
      footer={
        <p className="auth-gate-switch">
          Hisobingiz yo&apos;qmi? <Link to="/register">Ro&apos;yxatdan o&apos;tish</Link>
        </p>
      }
    >
      <form className="auth-gate-form" onSubmit={handleSubmit}>
        <AuthField
          icon="user"
          type="email"
          name="email"
          placeholder="Email yoki telefon raqami"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          autoComplete="email"
          required
        />
        <AuthField
          icon="lock"
          type="password"
          name="password"
          placeholder="Parol"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          required
        />


        {error && <p className="error auth-gate-error">{error}</p>}

        <button type="submit" className="auth-gate-cta" disabled={loading}>
          {loading ? "Kirilmoqda..." : "Kirish"}
        </button>
      </form>

      <AuthSocialRow onSuccess={handleGoogleSuccess} onError={setError} />
    </AuthOrbitShell>
  );
}
