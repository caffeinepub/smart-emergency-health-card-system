import { Phone } from 'lucide-react';

export default function StickyFooterBanner() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'smart-health-card'
  );

  return (
    <>
      <div className="sticky bottom-0 bg-gradient-to-r from-medical-blue to-medical-teal text-white py-4 px-6 rounded-t-2xl shadow-lg z-40">
        <div className="container mx-auto flex items-center justify-between">
          <p className="text-sm sm:text-base font-medium">
            Need Emergency Help? We are here for you!
          </p>
          <div className="bg-white/20 p-3 rounded-full hover:bg-white/30 transition-colors cursor-pointer">
            <Phone size={20} />
          </div>
        </div>
      </div>
      <footer className="bg-muted py-6 text-center text-sm text-muted-foreground">
        <p>
          © {currentYear} Smart Emergency Health Card System. Built with ❤️ using{' '}
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-medical-blue hover:underline"
          >
            caffeine.ai
          </a>
        </p>
      </footer>
    </>
  );
}
