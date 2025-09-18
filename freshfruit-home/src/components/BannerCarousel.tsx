// src/components/BannerCarousel.tsx
import { Carousel } from 'react-responsive-carousel';
import 'react-responsive-carousel/lib/styles/carousel.min.css';
import banner1 from '../assets/banners/banner1.jpg';
import banner2 from '../assets/banners/banner2.jpg';
import banner3 from '../assets/banners/banner3.jpg';

export default function BannerCarousel() {
  return (
    //
    <div className="rounded-xl overflow-hidden shadow-lg">
      <Carousel
        autoPlay
        infiniteLoop
        showThumbs={false}
        showStatus={false}
        interval={4000}
        swipeable
        emulateTouch
      >
        {[banner1, banner2, banner3].map((src, i) => (
          // ✅ 统一更小的高度（可按需再缩：h-32 / md:h-40 / lg:h-48）
          <div key={i} className="relative h-80 sm:h-96 md:h-[28rem] lg:h-[32rem]">

            {/* ✅ 让图片铺满容器并按比例裁切，一致的视觉尺寸 */}
            <img
              src={src}
              alt={`banner ${i + 1}`}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
        ))}
      </Carousel>
    </div>
  );
}
