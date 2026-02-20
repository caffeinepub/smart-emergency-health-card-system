import { ShieldAlert } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useNavigate } from '@tanstack/react-router';

export default function AccessDeniedScreen() {
  const navigate = useNavigate();

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <div className="bg-destructive/10 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
          <ShieldAlert size={48} className="text-destructive" />
        </div>
        <h1 className="text-3xl font-bold mb-4 text-foreground">Access Denied</h1>
        <p className="text-muted-foreground mb-8">
          You don't have permission to access this page. Please contact an administrator if you
          believe this is an error.
        </p>
        <Button onClick={() => navigate({ to: '/' })} className="bg-medical-blue">
          Go to Home
        </Button>
      </div>
    </div>
  );
}
