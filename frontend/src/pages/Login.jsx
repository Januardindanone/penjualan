import { useState } from "preact/hooks";

import { login } from "../services/authService";
import Toast from "../components/ui/Toast";

export default function Login({ onLoginSuccess }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState(null);
  const showToast = (message, type) => setToast({ message, type });

  const handleLogin = async () => {
    try {
      await login(username, password);
      showToast("Berhasil Login", "success");
      onLoginSuccess();
    } catch (err) {
      showToast(err.message, "error");
    }
  };

  return (
    <div class="p-4 max-w-sm mx-auto mt-20">
      <h1 class="text-2xl font-bold mb-4">Login</h1>

      <input
        class="border p-2 w-full mb-2"
        type="text"
        placeholder="Username"
        value={username}
        onInput={(e) => setUsername(e.target.value)}
      />

      <input
        class="border p-2 w-full mb-4"
        type="password"
        placeholder="Password"
        value={password}
        onInput={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        class="bg-blue-600 text-white px-4 py-2 w-full"
      >
        Login
      </button>
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
