import { SubTitle } from "../ui/SubTitle";
import { Title } from "../ui/Title";

export function GallerySection() {

  const gallery = [
    '/gallery/gallery-01.jpg',
    '/gallery/gallery-02.jpg',
    '/gallery/gallery-03.jpg',
    '/gallery/gallery-04.jpg',
    '/gallery/gallery-05.jpg',
    '/gallery/gallery-06.jpg',
    '/gallery/gallery-07.jpg',
    '/gallery/gallery-08.jpg',
  ]

  return (
    <section className="w-full bg-white">
      <div className="m-auto w-full max-w-6xl flex flex-col justify-center items-center gap-4 py-16 px-6">
        <Title>Por dentro de tudo</Title>
        <SubTitle>Conheça um pouco mais dos nossos espaços</SubTitle>

        <div className="w-full grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {gallery.map((image, index) => (
            <div key={index} className="overflow-hidden rounded-lg shadow-lg">
              <img src={image} alt={`Gallery Image ${index + 1}`} className="w-full h-auto object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
