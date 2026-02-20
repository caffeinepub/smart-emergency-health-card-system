import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useRegisterPatient } from '../hooks/useQueries';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useEffect } from 'react';

export default function PatientRegistration() {
  const navigate = useNavigate();
  const registerPatient = useRegisterPatient();
  const { identity, login, loginStatus } = useInternetIdentity();

  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    profession: '',
    medicalInsurance: 'no',
    bloodGroup: '',
    medicalCondition: '',
    allergies: '',
    address: '',
    emergencyContactName: '',
    neighbour1Name: '',
    neighbour1Phone: '',
    neighbour2Name: '',
    neighbour2Phone: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  const isAuthenticated = !!identity;

  useEffect(() => {
    if (!isAuthenticated && loginStatus !== 'logging-in') {
      toast.error('Please login first to register');
      navigate({ to: '/login' });
    }
  }, [isAuthenticated, loginStatus, navigate]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (formData.mobile.length !== 10 || !/^\d{10}$/.test(formData.mobile)) {
      newErrors.mobile = 'Mobile number must be exactly 10 digits';
    }
    if (!formData.email.includes('@gmail.com')) {
      newErrors.email = 'Email must be a @gmail.com address';
    }
    if (!formData.bloodGroup) newErrors.bloodGroup = 'Blood group is required';
    if (formData.neighbour1Phone.length !== 10 || !/^\d{10}$/.test(formData.neighbour1Phone)) {
      newErrors.neighbour1Phone = 'Phone number must be exactly 10 digits';
    }
    if (formData.neighbour2Phone.length !== 10 || !/^\d{10}$/.test(formData.neighbour2Phone)) {
      newErrors.neighbour2Phone = 'Phone number must be exactly 10 digits';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      toast.error('Please fix the errors in the form');
      return;
    }

    const allergiesArray = formData.allergies
      ? formData.allergies.split(',').map((a) => ({ name: a.trim(), severity: 'Unknown' }))
      : [];

    registerPatient.mutate(
      {
        name: formData.name,
        mobile: formData.mobile,
        email: formData.email,
        profession: formData.profession,
        medicalInsurance: formData.medicalInsurance === 'yes',
        bloodGroup: formData.bloodGroup,
        medicalCondition: formData.medicalCondition,
        allergies: allergiesArray.length > 0 ? allergiesArray : null,
        address: formData.address,
        emergencyContact: {
          name: formData.emergencyContactName,
          phone: formData.mobile,
        },
        neighbours: [
          { name: formData.neighbour1Name, phone: formData.neighbour1Phone },
          { name: formData.neighbour2Name, phone: formData.neighbour2Phone },
        ],
      },
      {
        onSuccess: (healthCardId) => {
          toast.success('Registration successful!');
          navigate({ to: '/registration-success', search: { healthCardId } });
        },
        onError: (error: any) => {
          toast.error('Registration failed', {
            description: error.message || 'Please try again',
          });
        },
      }
    );
  };

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4">
      <div className="container mx-auto max-w-3xl">
        <Card>
          <CardHeader>
            <CardTitle className="text-3xl">Patient Registration</CardTitle>
            <CardDescription>Fill in your details to create your health card</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={errors.name ? 'border-destructive' : ''}
                />
                {errors.name && <p className="text-sm text-destructive">{errors.name}</p>}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="mobile">Mobile Number (10 digits) *</Label>
                  <Input
                    id="mobile"
                    type="tel"
                    maxLength={10}
                    value={formData.mobile}
                    onChange={(e) => setFormData({ ...formData, mobile: e.target.value.replace(/\D/g, '') })}
                    className={errors.mobile ? 'border-destructive' : ''}
                  />
                  {errors.mobile && <p className="text-sm text-destructive">{errors.mobile}</p>}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email (@gmail.com) *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className={errors.email ? 'border-destructive' : ''}
                  />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="profession">Profession</Label>
                  <Input
                    id="profession"
                    value={formData.profession}
                    onChange={(e) => setFormData({ ...formData, profession: e.target.value })}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="medicalInsurance">Medical Insurance</Label>
                  <Select
                    value={formData.medicalInsurance}
                    onValueChange={(value) => setFormData({ ...formData, medicalInsurance: value })}
                  >
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="yes">Yes</SelectItem>
                      <SelectItem value="no">No</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="bloodGroup">Blood Group *</Label>
                <Select
                  value={formData.bloodGroup}
                  onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
                >
                  <SelectTrigger className={errors.bloodGroup ? 'border-destructive' : ''}>
                    <SelectValue placeholder="Select blood group" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="A+">A+</SelectItem>
                    <SelectItem value="A-">A-</SelectItem>
                    <SelectItem value="B+">B+</SelectItem>
                    <SelectItem value="B-">B-</SelectItem>
                    <SelectItem value="AB+">AB+</SelectItem>
                    <SelectItem value="AB-">AB-</SelectItem>
                    <SelectItem value="O+">O+</SelectItem>
                    <SelectItem value="O-">O-</SelectItem>
                  </SelectContent>
                </Select>
                {errors.bloodGroup && <p className="text-sm text-destructive">{errors.bloodGroup}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="medicalCondition">Medical Condition</Label>
                <Textarea
                  id="medicalCondition"
                  value={formData.medicalCondition}
                  onChange={(e) => setFormData({ ...formData, medicalCondition: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies (if any, comma-separated)</Label>
                <Input
                  id="allergies"
                  value={formData.allergies}
                  onChange={(e) => setFormData({ ...formData, allergies: e.target.value })}
                  placeholder="e.g., Penicillin, Peanuts"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="address">Address</Label>
                <Textarea
                  id="address"
                  value={formData.address}
                  onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                  rows={3}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="emergencyContactName">Emergency Contact Name</Label>
                <Input
                  id="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={(e) => setFormData({ ...formData, emergencyContactName: e.target.value })}
                />
              </div>

              <div className="border-t pt-6">
                <h3 className="text-lg font-semibold mb-4">Neighbour Contacts</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="neighbour1Name">Neighbour 1 Name</Label>
                      <Input
                        id="neighbour1Name"
                        value={formData.neighbour1Name}
                        onChange={(e) => setFormData({ ...formData, neighbour1Name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="neighbour1Phone">Neighbour 1 Phone (10 digits)</Label>
                      <Input
                        id="neighbour1Phone"
                        type="tel"
                        maxLength={10}
                        value={formData.neighbour1Phone}
                        onChange={(e) =>
                          setFormData({ ...formData, neighbour1Phone: e.target.value.replace(/\D/g, '') })
                        }
                        className={errors.neighbour1Phone ? 'border-destructive' : ''}
                      />
                      {errors.neighbour1Phone && (
                        <p className="text-sm text-destructive">{errors.neighbour1Phone}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="neighbour2Name">Neighbour 2 Name</Label>
                      <Input
                        id="neighbour2Name"
                        value={formData.neighbour2Name}
                        onChange={(e) => setFormData({ ...formData, neighbour2Name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="neighbour2Phone">Neighbour 2 Phone (10 digits)</Label>
                      <Input
                        id="neighbour2Phone"
                        type="tel"
                        maxLength={10}
                        value={formData.neighbour2Phone}
                        onChange={(e) =>
                          setFormData({ ...formData, neighbour2Phone: e.target.value.replace(/\D/g, '') })
                        }
                        className={errors.neighbour2Phone ? 'border-destructive' : ''}
                      />
                      {errors.neighbour2Phone && (
                        <p className="text-sm text-destructive">{errors.neighbour2Phone}</p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              <Button
                type="submit"
                disabled={registerPatient.isPending}
                className="w-full bg-medical-blue hover:bg-medical-blue/90"
                size="lg"
              >
                {registerPatient.isPending ? 'Submitting...' : 'Submit Registration'}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
