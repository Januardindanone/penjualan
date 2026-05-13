import { useState } from "preact/hooks";
import { saveAuth } from "../services/authService";
import request from "@/shared/services/apiClient";

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {
    if (!username || !password) {
      setError("Username dan password wajib diisi");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await request("/login", {
        method: "POST",
        body: JSON.stringify({ username, password }),
      });

      // LOGIN BERHASIL
      if (res && res.token) {
        saveAuth(res);
        onLoginSuccess();
        return;
      }

      // ERROR DARI BACKEND
      if (res && res.error) {
        setError(res.error);
        return;
      }

      // FALLBACK
      setError("Login gagal");
    } catch (err) {
      setError(err.message || "Terjadi kesalahan");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div class="min-h-screen flex items-center justify-center px-4 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500">
      <div class="w-full max-w-sm backdrop-blur-xl bg-white/20 border border-white/30 shadow-2xl rounded-3xl p-6 text-white">
        <div class="text-center mb-6">
          <h1 class="text-2xl font-bold">Selamat Datang 👋</h1>
          <p class="text-sm opacity-80">Login ke sistem penjualan</p>
        </div>

        {error && (
          <div class="mb-4 text-sm bg-red-500/20 border border-red-400/30 text-red-100 p-2 rounded-lg text-center">
            {error}
          </div>
        )}

        <div class="mb-3">
          <input
            class="w-full bg-white/20 placeholder-white/70 border border-white/30 p-3 rounded-xl outline-none focus:ring-2 focus:ring-white/50"
            placeholder="Username"
            value={username}
            onInput={(e) => setUsername(e.target.value)}
          />
        </div>

        <div class="mb-4 relative">
          <input
            class="w-full bg-white/20 placeholder-white/70 border border-white/30 p-3 rounded-xl outline-none focus:ring-2 focus:ring-white/50"
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onInput={(e) => setPassword(e.target.value)}
          />

          <span
            class="absolute right-3 top-3 text-sm cursor-pointer opacity-80"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>

        <button
          class={`w-full py-3 rounded-xl font-semibold transition-all duration-200 
          ${
            loading
              ? "bg-white/30"
              : "bg-gradient-to-r from-yellow-400 to-pink-500 active:scale-95 shadow-lg"
          }`}
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? "Memproses..." : "Masuk"}
        </button>

        <div class="text-center mt-5 text-xs opacity-70">
          Sistem Penjualan v0.2
        </div>
      </div>
    </div>
  );
}
