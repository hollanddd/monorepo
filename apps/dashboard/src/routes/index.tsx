import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-[calc(100vh-64px)] items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
          Welcome to a webpage
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">You made it!</p>
      </div>
    </main>
  );
}
