import { useNavigate } from '@tanstack/react-router';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import EmergencyButton from '../components/EmergencyButton';
import { MapPin, Lightbulb, Bell, CreditCard } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetCallerUserProfile, useSaveCallerUserProfile } from '../hooks/useQueries';
import { useEffect, useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

export default function Dashboard() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  const saveProfile = useSaveCallerUserProfile();
  const [showProfileSetup, setShowProfileSetup] = useState(false);
  const [profileName, setProfileName] = useState('');

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated) {
      navigate({ to: '/login' });
      return;
    }

    if (!profileLoading && isFetched && userProfile === null) {
      setShowProfileSetup(true);
    }
  }, [isAuthenticated, userProfile, profileLoading, isFetched, navigate]);

  const handleSaveProfile = () => {
    if (!profileName.trim()) {
      toast.error('Please enter your name');
      return;
    }

    saveProfile.mutate(
      { name: profileName },
      {
        onSuccess: () => {
          toast.success('Profile created successfully!');
          setShowProfileSetup(false);
        },
        onError: (error: any) => {
          toast.error('Failed to create profile', {
            description: error.message,
          });
        },
      }
    );
  };

  const features = [
    {
      icon: <MapPin size={40} className="text-medical-blue" />,
      title: 'Hospital Tracker',
      description: 'Find nearest hospitals, emergency rooms, and medical facilities in real time',
      path: '/hospital-tracker',
      color: 'from-blue-500 to-blue-600',
    },
    {
      icon: <Lightbulb size={40} className="text-yellow-500" />,
      title: 'Health Tips',
      description: 'Daily health tips, wellness advice, and preventive care recommendations',
      path: '/health-tips',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      icon: <Bell size={40} className="text-purple-500" />,
      title: 'Reminders',
      description: 'Set and manage your medication and appointment reminders',
      path: '/reminders',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: <CreditCard size={40} className="text-medical-teal" />,
      title: 'Your Health Card',
      description: 'View your complete health card with all your medical information',
      path: '/health-card',
      color: 'from-teal-500 to-green-500',
    },
  ];

  if (!isAuthenticated || profileLoading) {
    return null;
  }

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4 relative">
      <div className="absolute top-4 right-4">
        <EmergencyButton />
      </div>

      <div className="container mx-auto max-w-6xl pt-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">
            Welcome, {userProfile?.name || 'User'}!
          </h1>
          <p className="text-lg text-muted-foreground">
            Access your health services and emergency features
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="hover:shadow-xl transition-all duration-300 cursor-pointer transform hover:-translate-y-2 animate-in fade-in slide-in-from-bottom"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => navigate({ to: feature.path })}
            >
              <CardHeader>
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
                <CardDescription className="text-sm leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>

      <Dialog open={showProfileSetup} onOpenChange={setShowProfileSetup}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Welcome! Let's set up your profile</DialogTitle>
            <DialogDescription>Please enter your name to get started</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="profileName">Your Name</Label>
              <Input
                id="profileName"
                value={profileName}
                onChange={(e) => setProfileName(e.target.value)}
                placeholder="Enter your full name"
              />
            </div>
            <Button
              onClick={handleSaveProfile}
              disabled={saveProfile.isPending}
              className="w-full bg-medical-blue"
            >
              {saveProfile.isPending ? 'Saving...' : 'Continue'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
