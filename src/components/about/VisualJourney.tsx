import AnimatedSection from './AnimatedSection';
import Masonry from '../Masonry';

const galleryItems = [
    { id: '1', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484845024_1038438771640404_236240695099399620_n.jpg?stp=cp6_dst-jpg_tt6&_nc_cat=102&ccb=1-7&_nc_sid=833d8c&_nc_ohc=o53slyacpqcQ7kNvwGjm2LI&_nc_oc=AdmBKvy3cVYhMMj9NzgZC8pPiN343ciXGZrnYb_xrPmwrgRQukuMdcRWnwCePZHefGVF4Bi_3fQ3IdGZMtIvbuBQ&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=J8PqaPCKPP20sm8DvJOXUQ&oh=00_AfQltS-U_sFtsD2dnph-5pZTg8eNz9wSUQrECUx7y_VZBw&oe=686F091C', url: '#', hint: 'office meeting', height: 800 },
    { id: '2', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484870326_1035183348632613_974962908880681514_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=gkROiBE9u7kQ7kNvwFpIqjF&_nc_oc=AdkrXKMu3FVenS8EtiIzQ0skbTzTSSk75oy25YMLH4IcM6YEmUdlP_x1La_ErfweiQ33UT99Bws3T99jhUD8nf0V&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=DmrQ3NjV8a1d2hIYM_TehQ&oh=00_AfQerS4hh42D5HUvmuR7rporZtIf_cPAb1riAHaIZ197YQ&oe=686F02CE', url: '#', hint: 'group photo', height: 600 },
    { id: '3', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484519559_1033784772105804_4705013213373777116_n.jpg?_nc_cat=110&ccb=1-7&_nc_sid=127cfc&_nc_ohc=p302PzaJvFIQ7kNvwEwB4Tz&_nc_oc=AdmY8H8Zb4mt0C3ZqjD4Do3LCc-8koRJmpmRCRfDnt4xFpI1L8735JFLoIDf8VOq5dlaa3PTTjgbwcPHTZ51s8n9&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=UHLSMEvk04h1PYNq_1x0pQ&oh=00_AfSzOUgqkwr-sA7wtTTItOSNx1gjrYMowhxMFFYV1p0v0Q&oe=686F0847', url: '#', hint: 'presentation event', height: 700 },
    { id: '4', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484176192_1031996432284638_4030737682760964134_n.jpg?stp=c268.0.1065.1065a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=714c7a&_nc_ohc=SCARKE71y-wQ7kNvwEkR_UU&_nc_oc=AdnWJ4sHDJP4s3zqEQyReys3ivByyIP_z1X7H8w4eZ-w-uT1OLTP9qgmpo1lnfAjDKzgWxCx2QT7OsWIndTlI8lE&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=UHaqu5d0CUzQON8J2AN_3w&oh=00_AfRsDnoZIPGDcZnXZJezTB5MlQhfufeSwHLzzO5-vEr3kg&oe=686F0389', url: '#', hint: 'conference discussion', height: 650 },
    { id: '5', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/481193749_9451095261616905_7119903863436775956_n.jpg?stp=c215.0.851.851a_dst-jpg_s206x206_tt6&_nc_cat=100&ccb=1-7&_nc_sid=714c7a&_nc_ohc=nU15jMR4W_sQ7kNvwEce6zu&_nc_oc=Admjzs-AZc1KRdvn9arP6zUKFWhNMSPDy7HLbhTX-s3ZHtbiS0GAsGjsgKWJ8WvOKxm7EgnP-sIR7ruvm0arvhFZ&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=xxMFjvmGCNClsycYnbvTrg&oh=00_AfQ-cC-389g3TLbCD73gL11SDm6NbkuY5dkn6rsrtdg8YQ&oe=686EFA42', url: '#', hint: 'team award', height: 850 },
    { id: '6', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/481898777_9506577302735367_5571073441225665194_n.jpg?_nc_cat=100&ccb=1-7&_nc_sid=127cfc&_nc_ohc=IA1DSJn9BG0Q7kNvwEqApwk&_nc_oc=AdklqEJj5HSaVnxjg9l15bCf-y_ZETwJbogkUHdyKaRVvWI-XONXGlkFCY4qQ0gZU3v30ByGbHlzNTBNg1FnQQuC&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=Snjq4-Es30rzFw9QRs0Xlw&oh=00_AfSkZDdrbwGra_ZB5g9rg5drz-_zK4vWYoK4loAGyLg1rQ&oe=686F1C34', url: '#', hint: 'office collaboration', height: 750 },
    { id: '7', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484049576_1031996585617956_3383938361546897913_n.jpg?stp=c268.0.1065.1065a_dst-jpg_s206x206_tt6&_nc_cat=111&ccb=1-7&_nc_sid=714c7a&_nc_ohc=yD4BOns3QSYQ7kNvwHubZWs&_nc_oc=AdlTfXZZ6GgKkpxdD3-kB-RdBPEukjtC63Le8z0Pg7ibDNlchP4P7nCbavcrrqg1EPRQo1czGa0LrLe9o-FgL7Er&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=jnPYml5UAdJlMcXInFTQ5Q&oh=00_AfRP6vmIeYDnJ6HVPO3Ln81WLO2zeJ_x8X67bCQDOlfRog&oe=686F062D', url: '#', hint: 'seminar speaker', height: 900 },
    { id: '8', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/485161321_1038438784973736_4956326638456556346_n.jpg?stp=c256.0.1536.1536a_cp6_dst-jpg_s206x206_tt6&_nc_cat=110&ccb=1-7&_nc_sid=50ad20&_nc_ohc=-oFRVJ2wsJIQ7kNvwH21fNN&_nc_oc=AdmJERszEPEwAJbVdQ5PrJpl_0dT8eso5HI20NV-2dAPLPqbwsJS4OCUxfB4KmtshAp14FLPZiPQGC8h3QJMOtNA&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=fX0BPZg0LJuqbqN5zYQcSA&oh=00_AfTGSLglRZEYYHeC421rAHV9fMo16HTY5hKHPdzQFZIeiQ&oe=6871997B', url: '#', hint: 'team photo', height: 720 },
    { id: '9', img: 'https://scontent.fisb12-1.fna.fbcdn.net/v/t39.30808-6/484868561_1035183381965943_4250833086763949066_n.jpg?stp=c256.0.1536.1536a_dst-jpg_s206x206_tt6&_nc_cat=109&ccb=1-7&_nc_sid=714c7a&_nc_ohc=ag_wm8hFdd0Q7kNvwHl-0CE&_nc_oc=Adktufjk1XxiVohvmCgTJBh8vk7A0M6fRIcvFV_bJ6FDzZQ7rDJ6hM9ha8sZX_gMCPfxfNjXNhfIjKhTzBNdwYXI&_nc_zt=23&_nc_ht=scontent.fisb12-1.fna&_nc_gid=-PXsyG31-SvlMUha1NgRRg&oh=00_AfTHbB5joS5NtrokEdlYURlRwJOt2zRAYFCu2hdeQT0EDA&oe=68718070', url: '#', hint: 'group discussion', height: 680 },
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
