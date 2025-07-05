import { redirect } from "next/navigation";
import Carousel from "./components/Carousel/Carousel";
import { CalculateYourSpace } from "./components/sections/CalculateYourSpace";
import { DifferencesSection } from "./components/sections/DifferencesSection";
import { FAQSection } from "./components/sections/FAQSection";
import { GallerySection } from "./components/sections/GallerySection";
import { VideoSection } from "./components/sections/VideoSection";
import { WhatCanBeStored } from "./components/sections/WhatCanBeStoredSection";
import { WhatCannotBeStored } from "./components/sections/WhatCannotBeStored";
import { WhatIsItForSection } from "./components/sections/WhatIsItForSection";

export default async function Home({ searchParams }: { searchParams?: Record<string, string> }) {
  const allowedParams = new Set(['utm_source', 'utm_medium']); // ex: permitidos

  const params = await searchParams;

  const hasInvalidParam = Object.keys(params ?? {}).some(
    (key) => !allowedParams.has(key)
  );

  if (hasInvalidParam) {
    redirect('/404');
  }

  return (
    <main className="w-full flex flex-col">
      <div className="mt-20">
        <Carousel />
      </div>
      <VideoSection />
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
