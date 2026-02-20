import { Zap, Database, Shield, Heart } from 'lucide-react';

export default function WhyChooseUsSection() {
  const reasons = [
    {
      icon: <Zap size={40} className="text-white" />,
      label: 'Fast Emergency Response',
      color: 'from-orange-400 to-red-500',
    },
    {
      icon: <Database size={40} className="text-white" />,
      label: 'Accurate Medical Data',
      color: 'from-blue-400 to-blue-600',
    },
    {
      icon: <Shield size={40} className="text-white" />,
      label: 'Safe Collection',
      color: 'from-green-400 to-green-600',
    },
    {
      icon: <Heart size={40} className="text-white" />,
      label: 'Helps Save Lives',
      color: 'from-pink-400 to-red-500',
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-muted/30 to-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Why Choose Us
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="flex flex-col items-center gap-4 animate-in fade-in zoom-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div
                className={`w-24 h-24 rounded-full bg-gradient-to-br ${reason.color} flex items-center justify-center shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer`}
              >
                {reason.icon}
              </div>
              <p className="text-center font-medium text-foreground">{reason.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
