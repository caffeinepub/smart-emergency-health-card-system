import { useNavigate } from '@tanstack/react-router';
import { Button } from '@/components/ui/button';
import WhatWeDoSection from '../components/WhatWeDoSection';
import WhyUseSection from '../components/WhyUseSection';
import WhyChooseUsSection from '../components/WhyChooseUsSection';
import { ArrowRight } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-white via-medical-blue/5 to-medical-teal/10 py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6 animate-in fade-in slide-in-from-left duration-700">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Smart Emergency Health Card System
              </h1>
              <p className="text-xl md:text-2xl text-medical-blue font-semibold">
                Your health is one click away from help.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Get instant access to your medical data in emergencies. Our smart health card
                system ensures your critical health information is always available when you need
                it most, helping medical professionals provide faster and better care.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Button
                  size="lg"
                  onClick={() => navigate({ to: '/register' })}
                  className="bg-gradient-to-r from-medical-blue to-medical-teal hover:opacity-90 text-lg"
                >
                  Get Your Health Card
                  <ArrowRight className="ml-2" size={20} />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate({ to: '/login' })}
                  className="text-lg border-medical-blue text-medical-blue hover:bg-medical-blue/10"
                >
                  Login
                </Button>
              </div>
            </div>
            <div className="flex justify-center animate-in fade-in slide-in-from-right duration-700">
              <img
                src="/assets/generated/doctor-hero.dim_800x600.png"
                alt="Doctor with stethoscope"
                className="rounded-2xl shadow-2xl max-w-full h-auto hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      <WhatWeDoSection />
      <WhyUseSection />
      <WhyChooseUsSection />
    </div>
  );
}
