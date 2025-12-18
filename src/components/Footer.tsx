import { Container } from './Container';
import { Coffee } from 'lucide-react';

export function Footer() {
  return (
    <footer className="py-12 mt-auto border-t border-white/10 bg-black/20">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-sm text-gray-400">
            © {new Date().getFullYear()} Blowfish Next. Powered by Next.js.
          </div>
          
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">Hecho con ❤️</span>
            <div className="p-3 bg-yellow-400 rounded-full text-black hover:scale-110 transition-transform cursor-pointer">
              <Coffee className="w-5 h-5" />
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
