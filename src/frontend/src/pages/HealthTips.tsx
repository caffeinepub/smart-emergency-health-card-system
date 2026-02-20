import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { useGetHealthTips } from '../hooks/useQueries';
import { Lightbulb } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function HealthTips() {
  const { data: tips, isLoading } = useGetHealthTips();

  return (
    <div className="min-h-[80vh] bg-gradient-to-br from-medical-blue/5 to-medical-teal/10 py-12 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4 text-foreground">Health Tips</h1>
          <p className="text-lg text-muted-foreground">
            Daily wellness advice and preventive care recommendations
          </p>
        </div>

        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <Card key={i}>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-full mb-2" />
                  <Skeleton className="h-4 w-3/4" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : tips && tips.length > 0 ? (
          <div className="space-y-4">
            {tips.map((tip, index) => (
              <Card
                key={tip.id}
                className="hover:shadow-lg transition-shadow animate-in fade-in slide-in-from-bottom"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <CardHeader>
                  <CardTitle className="flex items-start gap-3">
                    <div className="bg-gradient-to-br from-yellow-400 to-orange-500 p-2 rounded-full flex-shrink-0">
                      <Lightbulb size={20} className="text-white" />
                    </div>
                    <span className="text-lg leading-relaxed">{tip.tip}</span>
                  </CardTitle>
                </CardHeader>
              </Card>
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="p-12 text-center">
              <p className="text-muted-foreground">No health tips available at the moment</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
