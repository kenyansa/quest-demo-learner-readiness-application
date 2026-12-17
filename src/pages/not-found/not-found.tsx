import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export default function NotFound() {
  return (
    <main className="min-h-[70vh] flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="p-6 space-y-4">
          <div className="space-y-1">
            <h1 className="text-xl font-semibold text-blue-900">Page not found</h1>
            <p className="text-sm text-slate-600">
              The page you’re looking for doesn’t exist, or it may have moved.
            </p>
          </div>

          <Button asChild size="lg" className="w-full">
            <Link to="/">Back to Dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </main>
  );
}
