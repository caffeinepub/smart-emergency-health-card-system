import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import EmergencyButton from '../components/EmergencyButton';
import { useEffect } from 'react';
import { useGetCallerUserProfile } from '../hooks/useQueries';
import { LogIn, UserPlus } from 'lucide-react';

export default function Login() {
  const navigate = useNavigate();
  const { identity, login, loginStatus } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (isAuthenticated && !profileLoading && isFetched && userProfile) {
      navigate({ to: '/dashboard' });
    }
  }, [isAuthenticated, userProfile, profileLoading, isFetched, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4 relative">
      <div className="absolute top-4 right-4">
        <EmergencyButton />
      </div>

      <div className="container mx-auto max-w-4xl pt-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Welcome Back</h1>
          <p className="text-lg text-muted-foreground">
            Access your health card and emergency services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <LogIn className="text-medical-blue" />
                Patient Login
              </CardTitle>
              <CardDescription>
                Login to access your health card and dashboard
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={handleLogin}
                disabled={loginStatus === 'logging-in'}
                className="w-full bg-medical-blue hover:bg-medical-blue/90"
                size="lg"
              >
                {loginStatus === 'logging-in' ? 'Logging in...' : 'Login with Internet Identity'}
              </Button>
            </CardContent>
          </Card>

          <Card className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <UserPlus className="text-medical-teal" />
                New Patient
              </CardTitle>
              <CardDescription>
                Register to create your digital health card
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                onClick={() => navigate({ to: '/register' })}
                className="w-full bg-medical-teal hover:bg-medical-teal/90"
                size="lg"
              >
                Register Now
              </Button>
            </CardContent>
          </Card>
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-muted-foreground">
            By logging in, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}
