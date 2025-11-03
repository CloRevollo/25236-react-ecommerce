import 'react-responsive-carousel/lib/styles/carousel.min.css';
import { Carousel } from 'react-responsive-carousel';
import img1 from '../assets/banner1.jpg';
import img2 from '../assets/banner2.jpg';

export default function CarouselBanner() {
    return (
        <Carousel autoPlay infiniteLoop showThumbs={false}>
            <div><img src={img1} alt="New arrivals" /></div>
            <div><img src={img2} alt="Best Seller" /></div>
        </Carousel>
    );
}

