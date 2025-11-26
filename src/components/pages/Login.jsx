import AuthLayout from "../templates/AuthLayout";
import LoginForm from "../organisms/LoginForm";
import { Link } from "react-router";

export default function Login() {
    return (
        <AuthLayout>
            <h1 className="text-2xl font-bold mb-6 text-primary">Login</h1>
            <LoginForm />

            <p className="text-sm mt-4 text-center">
                Belum punya akun?{" "}
                <Link
                    to="/register"
                    className="text-primary font-semibold"
                >
                    Daftar di sini
                </Link>
            </p>
        </AuthLayout>
    )
}