import { useState } from "react";
import type { FormEvent } from "react";

import { Eye, EyeOff, LockKeyhole, Mail, LogIn } from "lucide-react";

import logo from "@/assets/brand/brasmoto-logo.webp";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);
  const [manterConectado, setManterConectado] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    // Temporariamente apenas para testar a interface.
    console.log({
      email,
      senha,
      manterConectado,
    });
  }

  return (
    <div>
      {/* Logo */}
      <img
        src={logo}
        alt="Brasmoto"
        className="mx-auto mb-8 h-16 object-contain"
      />

      {/* Apresentação */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-foreground">Acessar plataforma</h1>

        <p className="mt-2 text-muted-foreground">
          Entre com suas credenciais corporativas.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* E-mail */}
        <div>
          <label
            htmlFor="email"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            E-mail corporativo
          </label>

          <div className="flex items-center gap-3 rounded-lg border border-input px-4 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/15">
            <Mail className="shrink-0 text-muted-foreground" size={21} />

            <input
              id="email"
              type="email"
              required
              autoComplete="username"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="nome@brasmoto.com.br"
              className="h-14 w-full bg-transparent text-sm text-foreground outline-none"
            />
          </div>
        </div>

        {/* Senha */}
        <div>
          <label
            htmlFor="senha"
            className="mb-2 block text-sm font-semibold text-foreground"
          >
            Senha
          </label>

          <div className="flex items-center gap-3 rounded-lg border border-input px-4 transition-colors focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/15">
            <LockKeyhole className="shrink-0 text-muted-foreground" size={21} />

            <input
              id="senha"
              type={mostrarSenha ? "text" : "password"}
              required
              autoComplete="current-password"
              value={senha}
              onChange={(event) => setSenha(event.target.value)}
              placeholder="Digite sua senha"
              className="h-14 w-full bg-transparent text-sm text-foreground outline-none"
            />

            <button
              type="button"
              onClick={() => setMostrarSenha((atual) => !atual)}
              aria-label={mostrarSenha ? "Ocultar senha" : "Mostrar senha"}
              className="text-muted-foreground hover:text-foreground"
            >
              {mostrarSenha ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
        </div>

        {/* Opções */}
        <div className="flex items-center justify-between gap-3 text-sm">
          <label className="flex cursor-pointer items-center gap-2 text-muted-foreground">
            <input
              type="checkbox"
              checked={manterConectado}
              onChange={(event) => setManterConectado(event.target.checked)}
              className="size-4 accent-primary"
            />
            Manter conectado
          </label>

          <button
            type="button"
            className="font-semibold text-primary hover:underline"
          >
            Esqueci minha senha
          </button>
        </div>

        {/* Acessar */}
        <button
          type="submit"
          className="flex h-14 w-full items-center justify-center gap-3 rounded-lg bg-primary font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          <LogIn size={21} />
          Entrar na plataforma
        </button>
      </form>

      {/* Rodapé */}
      <p className="mt-8 text-center text-sm text-muted-foreground">
        Acesso exclusivo para colaboradores Brasmoto.
      </p>
    </div>
  );
}
