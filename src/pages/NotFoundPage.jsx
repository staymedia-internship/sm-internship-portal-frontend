import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center space-y-5">

        <h1 className="text-7xl font-bold">404</h1>

        <h2 className="text-2xl font-semibold">
          Page Not Found
        </h2>

        <p className="text-muted-foreground">
          The page you are looking for does not exist.
        </p>

        <Button onClick={() => navigate("/")}>
          Return Home
        </Button>

      </div>
    </main>
  );
}

export default NotFoundPage;