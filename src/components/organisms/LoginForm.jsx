import React, { useContext, useState, useRef } from "react";
import Input from "../atoms/Input";
import Button from "../atoms/Button";
import { AuthContext } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { useNavigate } from "react-router";

// simple client-side validator
const validate = ({ identifier, password }) => {
  const errors = {};
  if (!identifier || identifier.trim() === "") {
    errors.identifier = "Email atau username wajib diisi.";
  } else if (identifier.length < 3) {
    errors.identifier = "Minimal 3 karakter untuk username/email.";
  }

  if (!password || password.trim() === "") {
    errors.password = "Password wajib diisi.";
  } else if (password.length < 6) {
    errors.password = "Password minimal 6 karakter.";
  }

  return errors;
};

export default function LoginForm() {
  const { login } = useContext(AuthContext);
  const [form, setForm] = useState({ identifier: "", password: "" });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const idRef = useRef();
  const pwRef = useRef();
  const navigate = useNavigate();  

  const handleSubmit = async (e) => {
    e.preventDefault();

    const v = validate(form);
    setErrors(v);

    // show inline UX errors
    if (v.identifier) {
      idRef.current?.focus();
      toast.error(v.identifier);
      return;
    }
    if (v.password) {
      pwRef.current?.focus();
      toast.error(v.password);
      return;
    }

    try {
      setLoading(true);

      await login({
        identifier: form.identifier,
        password: form.password,
      });

      toast.success("Login berhasil!");
      navigate("/dashboard");

    } catch (err) {
      const message =
        err?.response?.data?.message ||
        err?.message ||
        "Gagal login — periksa kredensial.";
      toast.error(Array.isArray(message) ? message.join(", ") : message);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit2 = async (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 1000);
    navigate("/dashboard2");
  }

  return (
    <form onSubmit={handleSubmit2} className="flex flex-col gap-4" noValidate>
      <Input
        id="identifier"
        label="Email atau Username"
        placeholder="Email atau username"
        value={form.identifier}
        onChange={(e) => setForm({ ...form, identifier: e.target.value })}
        error={errors.identifier}
        ref={idRef}
      />

      <Input
        id="password"
        type="password"
        label="Password"
        placeholder="Masukkan password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
        error={errors.password}
        ref={pwRef}
      />

      <Button type="submit" loading={loading}>
        Login
      </Button>
    </form>
  );
}
