import Carousel from "./components/Carousel/Carousel";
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
    <main className="w-full flex flex-col">
      <div className="mt-20">
        <Carousel />
      </div>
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
  );
}
