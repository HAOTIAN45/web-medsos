import { useState, useContext } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { registerService } from "../../services/authService";
import { AuthContext } from "../../context/AuthContext";

export default function RegisterForm() {
    const [form, setForm] = useState({
        fullname: "",
        username: "",
        email: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);
    const { login } = useContext(AuthContext);

    const handleSubmit = async(e) => {
        e.preventDefault();
        setLoading(true);

        await registerService(form);
        await login({ username: form.username, password: form.password });
    };

    return (
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <Input 
            label="Nama Lengkap"
            value={form.fullname}
            onChange={(e) => setForm({...form, fullname: e.target.value})}
            />
            <Input 
            label="Username"
            value={form.username}
            onChange={(e) => setForm({...form, username: e.target.value})}
            />
            <Input 
            label="Email"
            value={form.email}
            onChange={(e) => setForm({...form, email: e.target.value})}
            />
            <Input 
            label="Password"
            value={form.password}
            onChange={(e) => setForm({...form, password: e.target.value})}
            />
            <Button type="submit">
                {loading ? "Mendaftar..." : "Daftar"}
            </Button>
        </form>
    )
}