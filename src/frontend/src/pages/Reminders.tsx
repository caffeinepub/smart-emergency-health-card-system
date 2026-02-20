import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useGetReminders, useSetReminder } from '../hooks/useQueries';
import { Bell, Plus } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function Reminders() {
  const { data: reminders, isLoading } = useGetReminders();
  const setReminder = useSetReminder();
  const [showForm, setShowForm] = useState(false);
  const [reminderText, setReminderText] = useState('');
  const [reminderTime, setReminderTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!reminderText.trim() || !reminderTime) {
      toast.error('Please fill in all fields');
      return;
    }

    const timeInNano = BigInt(new Date(reminderTime).getTime()) * BigInt(1000000);
    const id = Date.now().toString();

    setReminder.mutate(
      { id, text: reminderText, time: timeInNano },
      {
        onSuccess: () => {
          toast.success('Reminder created successfully!');
          setReminderText('');
          setReminderTime('');
          setShowForm(false);
        },
        onError: (error: any) => {
          toast.error('Failed to create reminder', {
            description: error.message,
          });
        },
      }
    );
  };

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Reminders</h1>
          <p className="text-lg text-muted-foreground">
            Manage your medication and appointment reminders
          </p>
        </div>

        <div className="mb-6">
          <Button
            onClick={() => setShowForm(!showForm)}
            className="bg-medical-blue hover:bg-medical-blue/90"
          >
            <Plus className="mr-2" size={20} />
            {showForm ? 'Cancel' : 'Add New Reminder'}
          </Button>
        </div>

        {showForm && (
          <Card className="mb-6">
            <CardHeader>
              <CardTitle>Create New Reminder</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="reminderText">Reminder</Label>
                  <Input
                    id="reminderText"
                    value={reminderText}
                    onChange={(e) => setReminderText(e.target.value)}
                    placeholder="e.g., Take medication"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="reminderTime">Date & Time</Label>
                  <Input
                    id="reminderTime"
                    type="datetime-local"
                    value={reminderTime}
                    onChange={(e) => setReminderTime(e.target.value)}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={setReminder.isPending}
                  className="w-full bg-medical-teal hover:bg-medical-teal/90"
                >
                  {setReminder.isPending ? 'Creating...' : 'Create Reminder'}
                </Button>
              </form>
            </CardContent>
          </Card>
        )}

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-2" />
                  <Skeleton className="h-4 w-1/2" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : reminders && reminders.length > 0 ? (
          <div className="space-y-4">
            {reminders.map((reminder, index) => (
              <Card
                key={reminder.id}
                className="hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-purple-500 to-pink-500 p-2 rounded-full flex-shrink-0">
                      <Bell size={20} className="text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-lg">{reminder.text}</p>
                      <p className="text-sm text-muted-foreground mt-1">
                        {new Date(Number(reminder.time) / 1000000).toLocaleString()}
                      </p>
                    </div>
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No reminders set yet</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
