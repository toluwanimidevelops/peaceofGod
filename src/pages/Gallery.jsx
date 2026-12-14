import { Gallery as G } from "../assets/data";

const isVideo = (src) =>
  typeof src === "string" && /\.(mp4|webm|ogg|mov)$/i.test(src);

const Gallery = () => {
  return (
    <div data-nav-theme="light" className="px-6 md:px-12">
      <h1 className="text-center pt-40 max-md:text-3xl max-sm:text-2xl font-primary text-5xl font-bold text-[#1e1e1e]">View Our Gallery</h1>
      <div
        data-nav-theme="light"
        className="columns-4 max-lg:columns-3 max-md:columns-2 gap-2 pt-10 max-w-6xl mx-auto "
      >
        {G.map((item, i) => (
          <div key={i} className="mb-2 cursor-pointer break-inside-avoid">
            {isVideo(item) ? (
              <video
                src={item}
                className="w-full rounded-lg"
                controls
                playsInline
                preload="metadata"
              />
            ) : (
              <img
                src={item}
                alt={`Gallery item ${i + 1}`}
                className="w-full rounded-lg"
                loading="lazy"
              />
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default Gallery;
