import { Header } from "./components/Header";
import { BenefitsSection } from "./components/sections/BenefitsSection";
import { CalculateYourSpace } from "./components/sections/CalculateYourSpace";
import { DifferencesSection } from "./components/sections/DifferencesSection";
import { FAQSection } from "./components/sections/FAQSection";
import { GallerySection } from "./components/sections/GallerySection";
import { VideoSection } from "./components/sections/VideoSection";
import { WhatCanBeStored } from "./components/sections/WhatCanBeStoredSection";
import { WhatCannotBeStored } from "./components/sections/WhatCannotBeStored";
import { WhatIsItForSection } from "./components/sections/WhatIsItForSection";

export default function Home() {
  return (
    <div className="w-full flex flex-col">
      <Header />
      <main className="w-full flex flex-col">
        <VideoSection />
        <BenefitsSection />
        <WhatIsItForSection />
        <DifferencesSection />
        <CalculateYourSpace />
        <WhatCanBeStored />
        <WhatCannotBeStored />
        <GallerySection />
        <FAQSection />
      </main>
    </div>
  );
}
