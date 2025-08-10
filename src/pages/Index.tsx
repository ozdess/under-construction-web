import AnimatedGear from "@/components/AnimatedGear";
import { Construction} from "lucide-react";

const Index = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary overflow-hidden relative">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-10">
          <AnimatedGear size={60} delay="0s" />
        </div>
        <div className="absolute top-32 right-20">
          <AnimatedGear size={40} delay="1s" />
        </div>
        <div className="absolute bottom-20 left-32">
          <AnimatedGear size={50} delay="2s" />
        </div>
        <div className="absolute bottom-40 right-10">
          <AnimatedGear size={35} delay="0.5s" />
        </div>
      </div>

      <div className="relative z-10 min-h-screen flex flex-col">
        {/* Header */}
        <header className="p-6">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-xl font-bold text-foreground">Aperture</span>
            </div>
            <div className="text-sm text-muted-foreground">
              info@aperture.com.tr
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 flex items-center justify-center px-6">
          <div className="max-w-4xl mx-auto text-center space-y-12">
            {/* Hero Section */}
            <div className="space-y-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 px-4 py-2 bg-construction-primary/10 rounded-full border border-construction-primary/20">
                  <Construction className="w-5 h-5 text-construction-primary" />
                  <span className="text-construction-primary font-medium">Yapım Aşamasında</span>
                </div>

                <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-to-r from-construction-primary via-construction-secondary to-construction-accent bg-clip-text text-transparent leading-tight">
                  Yakında Aperture ile tanışın
                </h1>

                <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                  Çifte Havuzlar Mah. Eski Londra Asfaltı Cad.  Kuluçka Mrk. D2 Blok
                  No:
                  151/1F İç Kapı No: Z09
                  Esenler / İstanbul
                </p>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="p-6 text-center">
          <div className="max-w-6xl mx-auto space-y-4">
            <div className="flex justify-center gap-6">
              <a href={"mailto:info@aperture.com.tr"} className="text-muted-foreground hover:text-construction-primary">
                İletişim
              </a>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 APERTURE TİCARET AR-GE A.Ş. ALL RIGHTS RESERVED
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
