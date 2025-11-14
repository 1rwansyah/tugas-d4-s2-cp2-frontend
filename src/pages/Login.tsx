import { useAuth } from "@/hooks/useAuth";
import { Label } from "@radix-ui/react-label";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const {login} = useAuth ();
  const navigate = useNavigate ();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [erorMsg, setErorMsg] = useState("");

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (username === "admin" && password === "admin") {
       login("token_abc")
       navigate("/products")
    } else {
      setErorMsg("Username atau password salah");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-gray-100 dark:bg-zinc-800">
      <form
        onSubmit={handleLogin}
        className="w-full max-w-sm bg-white dark:bg-zinc-900 p-6 rounded shadow space-y-6"
      >
        <h1 className="text-2xl font-bold text-center">Login</h1>

        <div className="relative w-full">
          <input
            id="username"
            type="text"
            placeholder=" "
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="peer w-full border border-gray-300 dark:border-zinc-700 p-3 rounded outline-none focus:border-blue-500 bg-transparent"
          />
          <Label
            htmlFor="username"
            className="absolute left-3 top-3 text-gray-400 text-sm transition-all 
                       peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                       peer-focus:top-0 peer-focus:text-blue-500 peer-focus:text-sm">Username</Label>
        </div>
        <div className="relative w-full">
          <input
            id="password"
            type="password"
            placeholder=" "
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="peer w-full border border-gray-300 dark:border-zinc-700 p-3 rounded outline-none focus:border-blue-500 bg-transparent"/>
        <Label
            htmlFor="password"
            className="absolute left-3 top-3 text-gray-400 text-sm transition-all 
                       peer-placeholder-shown:top-3 peer-placeholder-shown:text-gray-400 peer-placeholder-shown:text-base
                       peer-focus:top-0 peer-focus:text-blue-500 peer-focus:text-sm">Password</Label>
        </div>

        {erorMsg && <p className="text-red-500 text-sm">{erorMsg}</p>}

        <button
          type="submit"
          className="w-full bg-blue-500 text-white py-3 px-4 rounded hover:bg-blue-600 transition-colors font-semibold"
        >
          Login
        </button>
      </form>
    </div>
  );
}
