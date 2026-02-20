import { useNavigate, useSearch } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle } from 'lucide-react';

export default function RegistrationSuccess() {
  const navigate = useNavigate();
  const search = useSearch({ strict: false }) as { healthCardId?: string };
  const healthCardId = search.healthCardId || 'N/A';

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4 flex items-center justify-center">
      <Card className="max-w-md w-full">
        <CardHeader className="text-center">
          <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle size={48} className="text-green-600" />
          </div>
          <CardTitle className="text-2xl">Registration Successful!</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6 text-center">
          <p className="text-muted-foreground">
            Your health card has been submitted successfully.
          </p>
          <div className="bg-muted p-4 rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">Your Health Card ID</p>
            <p className="text-lg font-mono font-bold text-foreground break-all">{healthCardId}</p>
          </div>
          <Button
            onClick={() => navigate({ to: '/dashboard' })}
            className="w-full bg-medical-blue hover:bg-medical-blue/90"
            size="lg"
          >
            Go to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
