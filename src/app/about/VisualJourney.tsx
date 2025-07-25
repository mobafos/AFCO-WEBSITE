
import AnimatedSection from './AnimatedSection';
import Masonry from '@/components/Masonry';

const galleryItems = [
    { id: '1', img: 'https://i.postimg.cc/TPtpZZtz/1.jpg', url: '#', hint: 'office meeting', height: 800 },
    { id: '2', img: 'https://i.postimg.cc/TPd0656p/10.jpg', url: '#', hint: 'group photo', height: 600 },
    { id: '3', img: 'https://i.postimg.cc/nL3kcVFT/11.jpg', url: '#', hint: 'presentation event', height: 700 },
    { id: '4', img: 'https://i.postimg.cc/Kz45KX4b/12.jpg', url: '#', hint: 'conference discussion', height: 650 },
    { id: '5', img: 'https://i.postimg.cc/wvPQLWsm/13.jpg', url: '#', hint: 'team award', height: 850 },
    { id: '6', img: 'https://i.postimg.cc/XNp2q5y5/2.jpg', url: '#', hint: 'office collaboration', height: 750 },
    { id: '7', img: 'https://i.postimg.cc/MXJT7xGQ/3.jpg', url: '#', hint: 'seminar speaker', height: 900 },
    { id: '8', img: 'https://i.postimg.cc/4dMn3pkw/4.jpg', url: '#', hint: 'team photo', height: 720 },
    { id: '9', img: 'https://i.postimg.cc/FzLzk1hv/5.jpg', url: '#', hint: 'group discussion', height: 680 },
    { id: '10', img: 'https://i.postimg.cc/HWR6yLQh/6.jpg', url: '#', hint: 'office meeting', height: 780 },
    { id: '11', img: 'https://i.postimg.cc/ZKNVFhHK/7.jpg', url: '#', hint: 'team award', height: 820 },
];

const VisualJourney = () => {
    return (
        <section className="py-20 sm:py-28 bg-dark-navy/95">
            <div className="container mx-auto px-4">
                <AnimatedSection>
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-headline font-bold">
                            <span className="text-accent">Inside AFCO: </span>
                            <span className="text-primary">A Visual Journey</span>
                        </h2>
                        <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                            Key moments from our client interactions, trainings, and team sessions.
                        </p>
                    </div>
                </AnimatedSection>
                <Masonry items={galleryItems} scaleOnHover hoverScale={1.05} colorShiftOnHover />
            </div>
        </section>
    )
}

export default VisualJourney;
