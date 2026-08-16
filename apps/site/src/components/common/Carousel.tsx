import Image from "next/image";

export interface ICarouselImage {
  alt?: string;
  src: string;
}

export interface ICarouselProps {
  images?: ICarouselImage[];
}

export default function Carousel({ images = [] }: ICarouselProps) {
  return (
    <div
      className="flex w-full snap-x snap-mandatory gap-5 overflow-x-auto pb-3"
      role="list"
    >
      {images.map((image, index) => (
        <div
          className="relative aspect-[16/10] w-[88%] flex-none snap-center overflow-hidden rounded-xl bg-mist sm:w-[72%] dark:bg-night-raised"
          key={`${image.src}-${index}`}
          role="listitem"
        >
          <Image
            alt={image.alt ?? ""}
            className="object-cover"
            fill
            sizes="(min-width: 768px) 60vw, 88vw"
            src={image.src}
          />
        </div>
      ))}
    </div>
  );
}
