import { Check } from 'lucide-react';

export default function WhyUseSection() {
  const benefits = [
    'Quick access to medical history',
    'Saves time in emergencies',
    'Hospital & ambulance friendly',
    'Secure and private',
    'No paperwork',
    'Works anytime, anywhere',
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Why Use Smart Emergency Health Card System
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div
                key={index}
                className="flex items-start gap-4 animate-in fade-in slide-in-from-left"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="bg-gradient-to-br from-medical-blue to-medical-teal p-2 rounded-full flex-shrink-0">
                  <Check size={20} className="text-white" />
                </div>
                <p className="text-lg text-foreground pt-1">{benefit}</p>
              </div>
            ))}
          </div>
          <div className="flex justify-center animate-in fade-in slide-in-from-right">
            <img
              src="/assets/generated/doctors-helping.dim_600x400.png"
              alt="Doctors helping patient"
              className="rounded-2xl shadow-lg max-w-full h-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
