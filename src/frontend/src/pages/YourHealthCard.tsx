import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetHealthCard } from '../hooks/useQueries';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Skeleton } from '@/components/ui/skeleton';
import { User, Phone, Mail, Briefcase, Droplet, MapPin, AlertCircle } from 'lucide-react';

export default function YourHealthCard() {
  const { identity } = useInternetIdentity();
  const { data: patient, isLoading } = useGetHealthCard();

  if (isLoading) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <Skeleton className="h-12 w-64 mx-auto mb-12" />
          <Card>
            <CardContent className="p-8">
              <Skeleton className="h-8 w-full mb-4" />
              <Skeleton className="h-6 w-3/4 mb-2" />
              <Skeleton className="h-6 w-1/2" />
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  if (!patient) {
    return (
      <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="p-12 text-center">
            <AlertCircle size={48} className="text-muted-foreground mx-auto mb-4" />
            <p className="text-muted-foreground">
              No health card found. Please complete your registration first.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Your Health Card</h1>
          <p className="text-lg text-muted-foreground">Complete medical information</p>
        </div>

        <Card className="mb-6 bg-gradient-to-br from-medical-blue to-medical-teal text-white">
          <CardContent className="p-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Smart Health Card</h2>
              <div className="bg-white/20 px-4 py-2 rounded-lg">
                <p className="text-sm">ID: {patient.healthCardId.slice(0, 20)}...</p>
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-3xl font-bold">{patient.name}</p>
              <p className="text-lg opacity-90">Blood Group: {patient.bloodGroup}</p>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User size={20} className="text-medical-blue" />
                Personal Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Name</p>
                <p className="font-medium">{patient.name}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Profession</p>
                <p className="font-medium">{patient.profession || 'N/A'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Medical Insurance</p>
                <p className="font-medium">{patient.medicalInsurance ? 'Yes' : 'No'}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Phone size={20} className="text-medical-teal" />
                Contact Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Mobile</p>
                <p className="font-medium">{patient.mobile}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Email</p>
                <p className="font-medium">{patient.email}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Droplet size={20} className="text-red-500" />
                Medical Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div>
                <p className="text-sm text-muted-foreground">Blood Group</p>
                <p className="font-medium">{patient.bloodGroup}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Medical Condition</p>
                <p className="font-medium">{patient.medicalCondition || 'None'}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">Allergies</p>
                <p className="font-medium">
                  {patient.allergies.length > 0
                    ? patient.allergies.map((a) => a.name).join(', ')
                    : 'None'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin size={20} className="text-medical-blue" />
                Address
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="font-medium">{patient.address || 'N/A'}</p>
            </CardContent>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <AlertCircle size={20} className="text-red-500" />
                Emergency Contacts
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground">Primary Contact</p>
                <p className="font-medium">
                  {patient.emergencyContact.name} - {patient.emergencyContact.phone}
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {patient.neighbours.map((neighbour, index) => (
                  <div key={index}>
                    <p className="text-sm text-muted-foreground">Neighbour {index + 1}</p>
                    <p className="font-medium">
                      {neighbour.name} - {neighbour.phone}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
