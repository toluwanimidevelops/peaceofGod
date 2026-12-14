import { useEffect, useState } from "react";
import { motion, MotionConfig } from "framer-motion";
import { fetchSermons } from "../../utils/youtube";

const ease = [0.22, 1, 0.36, 1];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};

const lineReveal = {
  hidden: { y: "110%" },
  show: { y: 0, transition: { duration: 0.8, ease } },
};

const pop = {
  hidden: { opacity: 0, scale: 0.6 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { type: "spring", stiffness: 260, damping: 16 },
  },
};

const LatestSermon = () => {
  const [video, setVideo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    fetchSermons()
      .then((data) => {
        // live stream first, otherwise the newest video that isn't just scheduled
        setVideo(
          data.find((v) => v.isLive) || data.find((v) => !v.isUpcoming) || null,
        );
      })
      .catch(() => setVideo(null))
      .finally(() => setLoading(false));
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#1a699c] w-full min-h-125 flex max-md:flex-col justify-center items-center overflow-hidden">
        <div className="w-160 max-lg:w-100 max-md:order-1 max-md:w-full max-w-full">
          <motion.div
            className="flex justify-end px-6 md:px-12 py-12 flex-col"
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.3 }}
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex min-h-9 w-fit mb-5 items-center justify-center rounded-full border border-[#c5d51a] bg-[#f0f5fc]/6 px-4 py-2 text-xs leading-none text-white"
            >
              Missed Service
            </motion.p>

            <h2 className="uppercase text-white text-6xl max-lg:text-4xl max-md:text-4xl max-sm:text-4xl font-extrabold font-main">
              <span className="block overflow-hidden pb-1">
                <motion.span variants={lineReveal} className="block">
                  Catch up on
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span variants={lineReveal} className="block">
                  our powerful
                </motion.span>
              </span>
              {/* Outer span animates; inner span keeps the rotation */}
              <motion.span
                variants={pop}
                className="block mt-5 w-fit origin-left"
              >
                <span className="bg-[#c5d51a] rounded-md text-[#1a699c] rotate-10 block p-2 w-fit">
                  SERMON
                </span>
              </motion.span>
            </h2>
          </motion.div>
        </div>

        {/* right side: latest live / latest upload, autoplays (muted) on scroll */}
        <motion.div
          className="relative flex-1 md:min-h-125 max-md:w-full max-md:aspect-video bg-black"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          onViewportEnter={() => setInView(true)}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
        >
          {(loading || !inView) && (
            <div className="absolute inset-0 animate-pulse bg-white/10" />
          )}

          {!loading && inView && video && (
            <iframe
              className="absolute inset-0 h-full w-full border-0"
              src={`https://www.youtube-nocookie.com/embed/${video.id}?rel=0&autoplay=1&mute=1&playsinline=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
              allowFullScreen
            />
          )}

          {!loading && !video && (
            <p className="absolute inset-0 grid place-items-center px-6 text-center text-sm text-white/70">
              Couldn't load the latest sermon right now.
            </p>
          )}
        </motion.div>
      </div>
    </MotionConfig>
  );
};

export default LatestSermon;
