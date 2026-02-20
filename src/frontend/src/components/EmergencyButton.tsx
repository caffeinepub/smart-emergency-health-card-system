import { Button } from '@/components/ui/button';
import { AlertCircle } from 'lucide-react';
import { useSendEmergencyAlert } from '../hooks/useQueries';
import { toast } from 'sonner';

export default function EmergencyButton() {
  const sendAlert = useSendEmergencyAlert();

  const handleEmergency = () => {
    const location = 'Simulated Location: 40.7128° N, 74.0060° W';
    sendAlert.mutate(location, {
      onSuccess: () => {
        toast.success('Emergency alert sent successfully!', {
          description: 'Hospitals and emergency contacts have been notified.',
        });
      },
      onError: (error: any) => {
        toast.error('Failed to send emergency alert', {
          description: error.message || 'Please try again.',
        });
      },
    });
  };

  return (
    <Button
      onClick={handleEmergency}
      disabled={sendAlert.isPending}
      className="bg-destructive hover:bg-destructive/90 text-destructive-foreground shadow-lg"
      size="lg"
    >
      <AlertCircle className="mr-2" size={20} />
      {sendAlert.isPending ? 'Sending...' : 'EMERGENCY'}
    </Button>
  );
}
