import { Badge } from "@/components/ui/badge";

function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-6">
      <div className="text-center space-y-5">

        <Badge>Development Environment</Badge>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
          StayMedia
        </h1>

        <h2 className="text-xl md:text-2xl font-medium">
          Internship Management Portal
        </h2>

        <p className="text-muted-foreground">
          Frontend development environment successfully configured.
        </p>

      </div>
    </main>
  );
}

export default HomePage;