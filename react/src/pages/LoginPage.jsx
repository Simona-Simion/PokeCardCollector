import { useState } from "react";
import { login, register } from "../services/authService";

function LoginPage({setToken, setUsuario}) {
    const [modoRegistro, setModoRegistro] = useState(false);

    const [nombre, setNombre] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [mensaje, setMensaje] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const data = modoRegistro
                ? await register(nombre, email, password)
                : await login(email, password);

            localStorage.setItem("token", data.token);
            setToken(data.token);

            const usuario = {
                usuarioId: data.usuarioId,
                nombreUsuario: data.nombreUsuario,
                email: data.email,
                monedas: data.monedas,
            };

            localStorage.setItem("usuario", JSON.stringify(usuario));
            setUsuario(usuario);

            setMensaje(modoRegistro ? "Registro correcto" : "Login correcto");
        }catch (error) {
             console.error(error);

             const mensajeBackend =
                 error.response?.data?.message ||
                 error.response?.data?.error ||
                 error.response?.data ||
                 "";

             const mensajeLimpio = String(mensajeBackend)
                 .replace("400 BAD_REQUEST", "")
                 .replace("401 UNAUTHORIZED", "")
                 .replaceAll('"', "")
                 .trim();

             setMensaje(
                 mensajeLimpio ||
                 (modoRegistro
                     ? "No se pudo crear la cuenta. Revisa los datos."
                     : "Email o contraseña incorrectos.")
             );
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center px-6 bg-gradient-to-br from-red-50 via-white to-yellow-50">
            <form
                onSubmit={handleSubmit}
                className="bg-white rounded-3xl shadow-xl border border-red-100 p-8 w-full max-w-md"
            >
                <h2 className="text-3xl font-bold text-slate-800 mb-2">
                    {modoRegistro ? "Crear cuenta" : "Iniciar sesión"}
                </h2>

                <p className="text-slate-500 mb-6">
                    {modoRegistro
                        ? "Regístrate para empezar tu colección"
                        : "Accede a tu colección Pokémon"}
                </p>

                {modoRegistro && (
                    <input
                        type="text"
                        placeholder="Nombre"
                        className="w-full border border-slate-200 rounded-xl px-4 py-3 mb-4"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                    />
                )}

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Contraseña"
                    autoComplete={modoRegistro ? "new-password" : "current-password"}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 mb-6"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl py-3 transition"
                >
                    {modoRegistro ? "Registrarme" : "Entrar"}
                </button>

                <button
                    type="button"
                    onClick={() => {
                        setModoRegistro(!modoRegistro);
                        setMensaje("");
                    }}
                    className="w-full mt-4 text-sm text-red-500 font-semibold hover:underline"
                >
                    {modoRegistro
                        ? "Ya tengo cuenta, iniciar sesión"
                        : "No tengo cuenta, crear una"}
                </button>

                {mensaje && (
                    <p className="mt-4 text-sm text-slate-600">
                        {mensaje}
                    </p>
                )}
            </form>
        </div>
    );
}

export default LoginPage;