import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Navigate } from "react-router";
import { loginUser } from "../shared/api/api";

const LoginPage = () => {
  const dispatch = useDispatch();
  const { token, isLoading, error } = useSelector((state) => state.auth);

  if (token) {
    return <Navigate to="/profile" />;
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;

    dispatch(
      loginUser({
        username: form.elements.username.value,
        password: form.elements.password.value,
      }),
    );
  };

  return (
    <div className="mx-auto max-w-sm rounded-2xl bg-white p-8 shadow">
      <h1 className="text-2xl font-bold text-slate-900">Вхід</h1>
      <form onSubmit={handleSubmit} className="mt-6 flex flex-col gap-4">
        <input
          type="text"
          name="username"
          placeholder="Логін"
          required
          className="rounded border border-slate-300 px-3 py-2"
        />
        <input
          type="text"
          name="password"
          placeholder="Пароль"
          required
          className="rounded border border-slate-300 px-3 py-2"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={isLoading}
          className="rounded-lg bg-indigo-600 py-2 font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {isLoading ? "Входимо" : "Увійти"}
        </button>
      </form>
    </div>
  );
};

export default LoginPage;
