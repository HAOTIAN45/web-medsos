import AuthLayout from "../templates/AuthLayout";
import RegisterForm from "../organisms/RegisterForm";
import { Link } from "react-router";

export default function Register() {
    return (
        <AuthLayout>
            <h1 className="text-2xl font-bold mb-6 text-primary">Daftar Akun</h1>
            <RegisterForm />

            <p className="text-sm mt-4 text-center">
                Sudah punya akun?{" "}
                <Link
                    to="/"
                    className="text-primary font-semibold"
                >
                    Login di sini
                </Link>
            </p>
        </AuthLayout>
    )
}