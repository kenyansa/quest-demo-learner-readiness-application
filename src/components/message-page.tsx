import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { usePageTitle } from '@/hooks/use-page-title';

/** A short message with one way forward, for missing pages and errors. */
export default function MessagePage({ title, message }: { title: string; message: string }) {
  usePageTitle(title);

  return (
    <div className="flex min-h-[70vh] items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardContent className="space-y-4 p-6">
          <h1 className="text-2xl font-bold text-navy">{title}</h1>
          <p className="text-sm text-slate-700">{message}</p>
          <Button asChild className="w-full">
            <Link to="/">Back to dashboard</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
