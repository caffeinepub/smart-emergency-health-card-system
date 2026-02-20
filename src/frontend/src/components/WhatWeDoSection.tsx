import { Activity, Bell, CreditCard } from 'lucide-react';

export default function WhatWeDoSection() {
  const features = [
    {
      icon: <Activity size={40} className="text-medical-blue" />,
      title: 'Instant Medical Access',
      description: 'Quick access to your complete medical history anytime, anywhere.',
    },
    {
      icon: <Bell size={40} className="text-medical-teal" />,
      title: 'Emergency Alert System',
      description: 'One-click emergency alerts to hospitals and your emergency contacts.',
    },
    {
      icon: <CreditCard size={40} className="text-medical-blue" />,
      title: 'Secure Digital Health Card',
      description: 'Your health information stored securely in a digital format.',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-white to-muted/30">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          What We Do
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="bg-gradient-to-br from-medical-blue/10 to-medical-teal/10 w-20 h-20 rounded-full flex items-center justify-center mb-6 mx-auto">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3 text-center text-foreground">
                {feature.title}
              </h3>
              <p className="text-muted-foreground text-center leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
