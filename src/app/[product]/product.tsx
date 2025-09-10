import { useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/free-mode';
import 'swiper/css/navigation';
import 'swiper/css/thumbs';
// import required modules
import { FreeMode, Navigation, Thumbs } from 'swiper/modules';


interface GalerieProps {
    id: number,
    image: string
}
export default function Product({ images }: { images : GalerieProps[] | undefined}) {

  const [thumbsSwiper, setThumbsSwiper] = useState(null);
  
  return (
    <div className='swiper-produit'>
        <Swiper
            loop={true}
            spaceBetween={10}
            navigation={true}
            thumbs={{ swiper: thumbsSwiper }}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper2"
        >
            {images?.map(pic => (
                <SwiperSlide key={pic.id}>
                    <img 
                        src={pic.image}
                        alt='Nom du produit' 
                    />
                </SwiperSlide>
            ))}
        </Swiper>
        <Swiper
            onSwiper={setThumbsSwiper}
            loop={true}
            spaceBetween={10}
            slidesPerView={4}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            className="mySwiper"
        >
            {images?.map(pic => (
                <SwiperSlide key={pic.id}>
                    <img 
                        src={pic.image}
                        alt='Nom du produit' 
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    </div>
  );
}
