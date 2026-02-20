import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetHospitals } from '../hooks/useQueries';
import { MapPin, Phone, CheckCircle, XCircle } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function HospitalTracker() {
  const { data: hospitals, isLoading } = useGetHospitals();

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Hospital Tracker</h1>
          <p className="text-lg text-muted-foreground">
            Find nearest hospitals and emergency facilities
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-3/4 mb-4" />
                  <Skeleton className="h-4 w-1/2 mb-2" />
                  <Skeleton className="h-4 w-1/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : hospitals && hospitals.length > 0 ? (
          <div className="space-y-4">
            {hospitals
              .sort((a, b) => a.distanceKm - b.distanceKm)
              .map((hospital, index) => (
                <Card
                  key={index}
                  className="hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom"
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <CardHeader>
                    <CardTitle className="flex items-start justify-between">
                      <span>{hospital.name}</span>
                      {hospital.availability ? (
                        <span className="flex items-center gap-1 text-sm font-normal text-green-600">
                          <CheckCircle size={16} />
                          Available
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-sm font-normal text-red-600">
                          <XCircle size={16} />
                          Busy
                        </span>
                      )}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2">
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin size={18} className="text-medical-blue" />
                      <span>{hospital.distanceKm.toFixed(1)} km away</span>
                    </div>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <Phone size={18} className="text-medical-teal" />
                      <a
                        href={`tel:${hospital.phoneNumber}`}
                        className="hover:text-medical-blue transition-colors"
                      >
                        {hospital.phoneNumber}
                      </a>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No hospitals found in your area</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
