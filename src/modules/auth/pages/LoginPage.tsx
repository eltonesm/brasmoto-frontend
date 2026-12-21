import { LoginForm } from "../components/LoginForm";
import loginVisual from "@/assets/brand/brasmoto-login-visual.webp";

export function LoginPage() {
  return (
    <main className="grid min-h-screen bg-background lg:grid-cols-2">
      {/* Painel institucional */}
      <section
        className="relative hidden bg-cover bg-center lg:block"
        style={{
          backgroundImage: `url(${loginVisual})`,
        }}
        aria-label="Identidade institucional Brasmoto"
      />

      {/* Painel de autenticação */}
      <section className="flex min-h-screen items-center justify-center bg-background px-6 py-10">
        <div className="w-full max-w-md">
          <LoginForm />
        </div>
      </section>
    </main>
  );
}
