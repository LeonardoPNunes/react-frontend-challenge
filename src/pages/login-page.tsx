import { zodResolver } from "@hookform/resolvers/zod";
import type { NavigateFn } from "@tanstack/react-router";
import { BookHeart, ShieldCheck } from "lucide-react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

import {
  type LoginFormValues,
  loginSchema,
} from "@/features/auth/model/auth-schema";
import { useAuthStore } from "@/features/auth/model/auth-store";
import { Button } from "@/shared/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/shared/ui/card";
import { Input } from "@/shared/ui/input";
import { ThemeToggle } from "@/shared/ui/theme-toggle";

type LoginPageProps = {
  navigate: NavigateFn;
};

export const LoginPage = ({ navigate }: LoginPageProps) => {
  const login = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: LoginFormValues) => {
    login(values.email);
    toast.success("Sessao iniciada com sucesso.");
    await navigate({ to: "/discover" });
  };

  return (
    <div className="min-h-screen px-4 py-6 sm:px-6">
      <div className="mx-auto flex max-w-6xl justify-end pb-4">
        <ThemeToggle />
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <section className="rounded-[2rem] border border-border/70 bg-card/85 p-8 shadow-soft backdrop-blur">
          <div className="space-y-6">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary">
              Frontend Challenge - INBAZZ
            </p>
            <div className="space-y-4">
              <h1 className="max-w-xl text-4xl font-semibold leading-tight sm:text-5xl">
                Organize sua biblioteca pessoal com uma estante virtual elegante
                e rapida.
              </h1>
              <p className="max-w-2xl text-base leading-7 text-muted-foreground">
                Pesquise na Google Books API, acompanhe leituras, alterne tema e
                mantenha sua coleção de forma local.
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-background/70">
                <CardContent className="p-5">
                  <BookHeart className="mb-3 h-6 w-6 text-primary" />
                  <p className="font-semibold">Descoberta inteligente</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Sistema de busca eficiente, com filtros e organização de
                    resultados, proporcionando uma navegação rápida e uma
                    experiência mais fluida para o usuário.
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-background/70">
                <CardContent className="p-5">
                  <ShieldCheck className="mb-3 h-6 w-6 text-primary" />
                  <p className="font-semibold">Sessao persistida</p>
                  <p className="mt-2 text-sm text-muted-foreground">
                    Autenticacao simulada com token ficticio salvo localmente.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <Card className="self-center">
          <CardHeader>
            <CardTitle>Entrar no Libris</CardTitle>
            <CardDescription>
              Use um email valido e uma senha com mais de 6 caracteres.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="email">
                  Email
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="voce@exemplo.com"
                  {...register("email")}
                />
                {errors.email ? (
                  <p className="text-sm text-destructive">
                    {errors.email.message}
                  </p>
                ) : null}
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium" htmlFor="password">
                  Senha
                </label>
                <Input
                  id="password"
                  type="password"
                  placeholder="*******"
                  {...register("password")}
                />
                {errors.password ? (
                  <p className="text-sm text-destructive">
                    {errors.password.message}
                  </p>
                ) : null}
              </div>

              <Button className="w-full" type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Entrando..." : "Entrar"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
