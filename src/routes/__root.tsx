import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter, HeadContent, Scripts, type ErrorComponentProps } from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-graphite px-5 text-paper">
      <div className="w-full max-w-xl border-t border-line-dark pt-7">
        <p className="eyebrow text-primary">Error 404</p>
        <h1 className="mt-7 text-5xl font-medium tracking-[-0.045em]">Esta página no existe.</h1>
        <p className="mt-5 text-sm leading-7 text-paper/65">Es posible que la dirección haya cambiado o que el enlace no sea correcto.</p>
        <Link to="/" className="mt-8 inline-flex min-h-12 items-center justify-center rounded-sm bg-primary px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground hover:bg-paper hover:text-graphite">Volver al inicio</Link>
      </div>
    </main>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-graphite px-5 text-paper">
      <div className="w-full max-w-xl border-t border-line-dark pt-7">
        <p className="eyebrow text-primary">No se pudo cargar la página</p>
        <h1 className="mt-7 text-4xl font-medium tracking-[-0.04em]">Ha ocurrido un error inesperado.</h1>
        <p className="mt-5 text-sm leading-7 text-paper/65">Puedes intentarlo de nuevo o regresar a la página principal.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <button onClick={() => { router.invalidate(); reset(); }} className="min-h-12 cursor-pointer rounded-sm bg-primary px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.1em] text-primary-foreground hover:bg-paper hover:text-graphite">Reintentar</button>
          <a href="/" className="inline-flex min-h-12 items-center rounded-sm border border-line-dark px-5 py-3 font-display text-xs font-semibold uppercase tracking-[0.1em] text-paper hover:border-primary hover:text-primary">Volver al inicio</a>
        </div>
      </div>
    </main>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Aluminios Salazar" },
      { name: "description", content: "Cerrajería y carpintería metálica en Murcia y toda España." },
      { property: "og:site_name", content: "Aluminios Salazar" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Space+Grotesk:wght@400;500;600&display=swap" },
      { rel: "icon", href: "/favicon.ico", type: "image/x-icon" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="es">
      <head><HeadContent /></head>
      <body>{children}<Scripts /></body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><Outlet /></QueryClientProvider>;
}
