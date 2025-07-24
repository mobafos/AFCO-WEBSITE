
'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import Navbar from '@/components/Navbar';
import FloatingSocialMenu from '@/components/FloatingSocialMenu';
import ScrollToTopButton from '@/components/ScrollToTopButton';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AtSign, Building, Clock, Facebook, Linkedin, Mail, MapPin, Phone, Send, Instagram, FileText } from 'lucide-react';
import dynamic from 'next/dynamic';

const Footer = dynamic(() => import('@/components/Footer'));
const ContactForm = dynamic(() => import('@/components/ContactForm').then(mod => mod.ContactForm));


const WhatsAppIcon = (props: React.ComponentProps<'svg'>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" {...props}><title>WhatsApp</title><path d="M12.04 2.004c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38c1.45.77 3.05 1.18 4.79 1.18h.01c5.46 0 9.91-4.45 9.91-9.91s-4.45-9.91-9.91-9.91zM12.04 20.15c-1.5 0-2.96-.39-4.29-1.13L3.81 20.2l1.2-3.94c-.85-1.38-1.32-2.97-1.32-4.63 0-4.54 3.69-8.23 8.24-8.23 4.54 0 8.23 3.69 8.23 8.23 0 4.55-3.69 8.24-8.24 8.24zm4.52-6.14c-.25-.12-1.47-.72-1.7-.82-.22-.1-.38-.12-.54.12-.16.25-.64.82-.79.98-.15.16-.3.18-.54.06-.25-.12-1.06-.39-2.02-1.25-.75-.66-1.25-1.48-1.4-1.73-.15-.25-.02-.38.1-.51.11-.11.25-.29.38-.43s.16-.25.24-.42c.08-.17.04-.31-.02-.43s-.54-1.29-.74-1.77c-.2-.48-.4-.41-.54-.42-.14-.01-.3 0-.46 0-.16 0-.42.06-.64.31-.22.25-.86.85-.86 2.07 0 1.22.88 2.4 1 2.56.12.16 1.76 2.68 4.28 3.77.6.26 1.08.42 1.45.53.64.2 1.22.17 1.69.1.5-.08 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.16-.47-.28z"/></svg>
);

const XIcon = (props: React.ComponentProps<'svg'>) => (
    <svg role="img" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" fill="currentColor" {...props}><title>X</title><path d="M18.901 1.153h3.68l-8.04 9.19L24 22.847h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.153h7.57l5.465 6.926L18.901 1.153zM16.91 20.64h2.036L6.61 3.24H4.42l12.49 17.4z"/></svg>
);

const TikTokIcon = (props: React.ComponentProps<'svg'>) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 256" fill="currentColor" {...props}>
    <path d="M232 64.006a72.08 72.08 0 0 1-47.3-17.7A71.52 71.52 0 0 1 160 6.006a8 8 0 0 0-8-8h-32a8 8 0 0 0-8 8v144a24 24 0 1 1-24-24 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8 72 72 0 1 0 72 72v-70.1a103.7 103.7 0 0 0 40 10.1 8 8 0 0 0 8-8v-32a8 8 0 0 0-8-8Z"/>
  </svg>
);

const socials = [
    { name: 'LinkedIn', icon: Linkedin, cta: 'View Profile', href: 'https://www.linkedin.com/company/106120612/admin/dashboard/', colorClass: 'hover:border-primary hover:shadow-primary/30', iconColor: 'group-hover:text-[#0077b5]' },
    { name: 'Facebook', icon: Facebook, cta: 'Follow Us', href: 'https://www.facebook.com/afcollp/', colorClass: 'hover:border-primary hover:shadow-primary/30', iconColor: 'group-hover:text-[#1877F2]' },
    { name: 'Instagram', icon: Instagram, cta: 'Follow Us', href: 'https://www.instagram.com/afco.isb/', colorClass: 'hover:border-primary hover:shadow-primary/30', iconColor: 'group-hover:text-[#E4405F]' },
    { name: 'TikTok', icon: TikTokIcon, cta: 'Watch Now', href: 'https://www.tiktok.com/@afco.isb', colorClass: 'hover:border-primary hover:shadow-primary/30', iconColor: 'group-hover:text-white' },
    { name: 'X (Twitter)', icon: XIcon, cta: 'Follow Us', href: 'https://www.x.com/afcollp', colorClass: 'hover:border-primary hover:shadow-primary/30', iconColor: 'group-hover:text-white' },
    { name: 'WhatsApp', icon: WhatsAppIcon, cta: 'Chat Now', href: 'https://api.whatsapp.com/send/?phone=92516124100', colorClass: 'hover:border-primary hover:shadow-primary/30', iconColor: 'group-hover:text-white' },
    { name: 'Company Profile', icon: FileText, cta: 'Download', href: 'https://drive.google.com/file/d/1EaAjxezOQIIul9W-1ZgEI72zS-M8N2EW/view?usp=sharing', colorClass: 'hover:border-accent hover:shadow-accent/30', iconColor: 'group-hover:text-accent' },
];


const teamContacts = [
    {
        name: 'Asif Fareed',
        title: 'Managing Partner/Director',
        phone: '0333-5216978',
        email: 'asif@afcollp.com',
        photoUrl: 'https://i.ibb.co/vxwYq9Nt/4.jpg',
        statusText: 'Schedule a Call',
        statusColor: '#10B981', // Tailwind green-500
        socials: [
            { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/Asif.fareed.adv' },
            { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/asif.fareed.adv/' },
            { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/asif-fareed-62619563/' },
        ],
    },
    {
        name: 'Mohsin Ali Syed',
        title: 'Manager Tax & Admin',
        phone: '051-6124100',
        email: 'mohsin@afcollp.com',
        photoUrl: 'https://i.ibb.co/wFHcpVFj/10.jpg',
        statusText: 'Responds in office hours',
        statusColor: '#f59e0b', // Tailwind amber-500
        socials: [
            { name: 'Facebook', icon: Facebook, href: 'https://www.facebook.com/m0hsinalisyed' },
            { name: 'Instagram', icon: Instagram, href: 'https://www.instagram.com/mohsinalisyed' },
            { name: 'LinkedIn', icon: Linkedin, href: 'https://www.linkedin.com/in/mohsinalisyed/' },
        ],
    }
];

const FADE_UP = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.6,
      ease: "easeOut",
    },
  }),
};

export default function ContactPage() {
    return (
        <div className="bg-dark-navy text-white">
            <Navbar />
            <main>
                {/* Hero Section */}
                <section className="relative py-40 md:py-56 text-center overflow-hidden">
                    <div className="absolute inset-0 z-0">
                        <Image src="https://images.unsplash.com/photo-1554755229-ca4470e22232?q=80&w=2940&auto=format&fit=crop" alt="Abstract texture background representing connectivity" fill priority className="object-cover opacity-20" data-ai-hint="abstract texture" />
                        <div className="absolute inset-0 bg-gradient-to-b from-dark-navy via-dark-navy/80 to-dark-navy" />
                        <div className="absolute inset-0 bg-grid-white/[0.05]" />
                    </div>
                    <div className="container mx-auto px-4 relative z-10 pt-16">
                        <motion.h1
                            className="text-5xl md:text-7xl font-headline font-bold mb-4"
                            variants={FADE_UP}
                            initial="hidden"
                            animate="visible"
                        >
                            Let's Connect
                        </motion.h1>
                        <motion.p
                            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto"
                            variants={FADE_UP}
                            initial="hidden"
                            animate="visible"
                            transition={{ delay: 0.2 }}
                        >
                            We’re here to support, guide, and grow with you. Reach out, and let's start the conversation.
                        </motion.p>
                    </div>
                </section>
                
                {/* Contact Form Section */}
                <motion.section 
                    className="container mx-auto px-4 -mt-24 pb-20 sm:pb-28 relative z-20"
                    variants={FADE_UP}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <Card className="bg-white/5 backdrop-blur-lg border border-white/10 shadow-2xl shadow-primary/10 rounded-2xl overflow-hidden max-w-4xl mx-auto">
                        <div className="p-6 sm:p-8">
                            <h2 className="text-3xl font-headline font-bold text-primary mb-4 flex items-center gap-3">
                                <Send />
                                Send Us a Message
                            </h2>
                            <p className="text-gray-300 mb-6">Have a question? Fill out the form below, and we'll get back to you shortly.</p>
                            <ContactForm />
                        </div>
                    </Card>
                </motion.section>
                
                {/* New Contact Details Section */}
                <section className="py-20 sm:py-28 bg-dark-navy">
                    <div className="container mx-auto px-4">
                        <motion.div 
                            className="text-center mb-16"
                            variants={FADE_UP}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-headline font-bold">
                                <span className="text-accent">Our </span>
                                <span className="text-primary">Contact Details</span>
                            </h2>
                            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                                We’re always here to help — reach us easily via the channels below.
                            </p>
                        </motion.div>
                        
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
                            <motion.div 
                                className="space-y-6 lg:col-span-2"
                                initial="hidden"
                                whileInView="visible"
                                viewport={{ once: true }}
                                variants={{
                                    visible: { transition: { staggerChildren: 0.15 } }
                                }}
                            >
                                <motion.div className="flex items-start gap-6 bg-white/5 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg hover:scale-[1.02]" variants={FADE_UP}>
                                    <div className="bg-primary/10 text-primary p-4 rounded-full mt-1 flex-shrink-0"><MapPin className="h-8 w-8" /></div>
                                    <div>
                                        <h3 className="text-xl font-headline font-bold text-accent mb-1">Location</h3>
                                        <div className="text-gray-300 text-lg leading-relaxed">
                                            <p>Office No. 10, 2nd Floor,</p>
                                            <p>Awan Plaza, G - 8 Markaz,</p>
                                            <p>Islamabad – Pakistan.</p>
                                        </div>
                                    </div>
                                </motion.div>
                                
                                <motion.div className="flex items-start gap-6 bg-white/5 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg hover:scale-[1.02]" variants={FADE_UP}>
                                    <div className="bg-primary/10 text-primary p-4 rounded-full mt-1 flex-shrink-0"><Phone className="h-8 w-8" /></div>
                                    <div>
                                        <h3 className="text-xl font-headline font-bold text-accent mb-1">Phone Number</h3>
                                        <div className="text-gray-300 text-lg leading-relaxed">
                                            <a href="tel:+92516124100" className="hover:text-primary transition-colors">+92-51-6124100</a>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div className="flex items-start gap-6 bg-white/5 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg hover:scale-[1.02]" variants={FADE_UP}>
                                    <div className="bg-primary/10 text-primary p-4 rounded-full mt-1 flex-shrink-0"><Mail className="h-8 w-8" /></div>
                                    <div>
                                        <h3 className="text-xl font-headline font-bold text-accent mb-1">Email</h3>
                                        <div className="text-gray-300 text-lg leading-relaxed">
                                            <a href="mailto:info@afcollp.com" className="hover:text-primary transition-colors">info@afcollp.com</a>
                                        </div>
                                    </div>
                                </motion.div>

                                <motion.div className="flex items-start gap-6 bg-white/5 p-6 rounded-lg border border-white/10 transition-all duration-300 hover:border-primary hover:bg-primary/5 hover:shadow-lg hover:scale-[1.02]" variants={FADE_UP}>
                                    <div className="bg-primary/10 text-primary p-4 rounded-full mt-1 flex-shrink-0"><Clock className="h-8 w-8" /></div>
                                    <div>
                                        <h3 className="text-xl font-headline font-bold text-accent mb-1">Office Timings</h3>
                                        <div className="text-gray-300 text-lg leading-relaxed">
                                            <p>Monday to Friday: 09:00 AM to 06:00 PM</p>
                                            <p>Saturday: 09:00 AM to 01:00 PM</p>
                                            <p>Sunday: Closed</p>
                                        </div>
                                    </div>
                                </motion.div>

                            </motion.div>

                            <motion.div 
                                className="hidden lg:flex justify-center items-center h-full"
                                initial={{ opacity: 0, scale: 0.8 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.8, delay: 0.4, ease: 'easeOut' }}
                            >
                                <div className="relative w-full h-full min-h-[450px] overflow-hidden rounded-xl border border-primary/20 shadow-2xl">
                                    <iframe 
                                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.352605958545!2d73.0492682!3d33.6998238!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfc9d1457283%3A0x7976c2572227f418!2sAsif%20Farid%20%26%20Company!5e0!3m2!1sen!2s!4v1753365339830!5m2!1sen!2s" 
                                        width="100%" 
                                        height="100%" 
                                        style={{ border: 0 }} 
                                        allowFullScreen={true}
                                        loading="lazy" 
                                        referrerPolicy="no-referrer-when-downgrade"
                                        title="AFCO LLP Location"
                                        className="grayscale-[0.8] invert-[0.9] contrast-[0.9]"
                                    ></iframe>
                                </div>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Key Contacts Section */}
                <section className="py-20 sm:py-28 bg-dark-navy/95">
                    <div className="container mx-auto px-4">
                        <motion.div 
                            className="text-center mb-16"
                            variants={FADE_UP}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                        >
                            <h2 className="text-4xl md:text-5xl font-headline font-bold">
                                <span className="text-primary">Talk to </span>
                                <span className="text-accent">Our Experts</span>
                            </h2>
                            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                                Reach out to AFCO’s senior leadership directly — we’re ready to help.
                            </p>
                            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                        </motion.div>
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
                            {teamContacts.map((member, index) => (
                                <motion.div
                                    key={member.name}
                                    variants={FADE_UP}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.3 }}
                                    transition={{ delay: 0.1 * index }}
                                >
                                    <Card className="group h-full bg-white/5 border-2 border-primary/20 text-left transition-all duration-300 hover:border-primary hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-2 p-6 flex flex-col items-start gap-6">
                                        <div className="flex flex-col sm:flex-row items-center w-full gap-6 text-center sm:text-left">
                                            <div className="relative w-[120px] h-[160px] rounded-3xl overflow-hidden border-4 border-white/10 shadow-lg group-hover:scale-105 transition-transform duration-300 flex-shrink-0">
                                                <Image src={member.photoUrl} alt={`Photo of ${member.name}`} fill className="object-cover" data-ai-hint="professional portrait" />
                                            </div>
                                            <div className="flex-grow">
                                                <h3 className="text-2xl font-headline font-bold text-white">{member.name}</h3>
                                                <p className="text-accent font-semibold mb-3">{member.title}</p>
                                                <div className="inline-flex items-center gap-2 text-xs font-medium text-white px-3 py-1 rounded-full" style={{backgroundColor: member.statusColor}}>
                                                    <span className="relative flex h-2 w-2">
                                                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                                                        <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                                                    </span>
                                                    <span>{member.statusText}</span>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="w-full space-y-3 pt-4 border-t border-white/10">
                                            <a href={`tel:${member.phone}`} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300 group/link">
                                                <div className="bg-primary/10 text-primary p-3 rounded-full transition-transform duration-300 group-hover/link:scale-110">
                                                    <Phone className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="text-gray-400 text-sm">Phone Number</p>
                                                    <p className="font-semibold text-white group-hover/link:text-primary transition-colors">{member.phone}</p>
                                                </div>
                                            </a>
                                            <a href={`mailto:${member.email}`} className="flex items-center gap-4 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-300 group/link">
                                                <div className="bg-primary/10 text-primary p-3 rounded-full transition-transform duration-300 group-hover/link:scale-110">
                                                    <AtSign className="h-5 w-5" />
                                                </div>
                                                <div>
                                                    <p className="text-gray-400 text-sm">Email Address</p>
                                                    <p className="font-semibold text-white group-hover/link:text-primary transition-colors">{member.email}</p>
                                                </div>
                                            </a>
                                        </div>
                                        <Button asChild className="w-full mt-auto sh02 bg-primary text-primary-foreground font-bold hover:bg-accent text-base py-3">
                                             <a href={`mailto:${member.email}`}>Contact {member.name.split(' ')[0]}</a>
                                        </Button>
                                        {member.socials && (
                                            <div className="w-full pt-4 mt-2 border-t border-white/10">
                                                <div className="flex justify-center sm:justify-start items-center gap-4">
                                                     <p className="text-sm font-semibold text-gray-300">Follow Us:</p>
                                                    {member.socials.map((social) => (
                                                        <a
                                                            key={social.name}
                                                            href={social.href}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-gray-400 hover:text-primary transition-colors duration-300"
                                                        >
                                                            <social.icon className="h-6 w-6" />
                                                            <span className="sr-only">{social.name}</span>
                                                        </a>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* Stay Connected Section */}
                <section className="py-20 sm:py-28 bg-dark-navy/95">
                    <div className="container mx-auto px-4">
                        <motion.div
                            className="text-center mb-16"
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, amount: 0.3 }}
                            variants={FADE_UP}
                        >
                            <h2 className="text-4xl md:text-5xl font-headline font-bold">
                                <span className="text-accent">Stay Connected </span>
                                <span className="text-primary">with AFCO</span>
                            </h2>
                            <p className="text-lg text-gray-300 mt-4 max-w-2xl mx-auto">
                                Follow, chat, or explore our presence across platforms — be part of the journey.
                            </p>
                            <div className="mt-4 h-1 w-24 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
                        </motion.div>

                        <div className="flex flex-wrap justify-center gap-8 max-w-6xl mx-auto">
                            {socials.map((social, index) => (
                                <motion.div
                                    key={social.name}
                                    custom={index}
                                    initial="hidden"
                                    whileInView="visible"
                                    viewport={{ once: true, amount: 0.3 }}
                                    variants={cardVariants}
                                    className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.34rem)] xl:w-[calc(25%-1.5rem)]"
                                >
                                    <a href={social.href} target="_blank" rel="noopener noreferrer" className="group block h-full">
                                        <Card className={`h-full bg-white/5 border border-white/10 text-center transition-all duration-300 ${social.colorClass} hover:border-2 hover:-translate-y-2 flex flex-col justify-between p-8 rounded-2xl shadow-lg`}>
                                            <div className="flex-grow flex flex-col items-center justify-center">
                                                <social.icon className={`h-12 w-12 mb-4 text-white transition-all duration-300 group-hover:scale-110 ${social.iconColor}`} />
                                                <h3 className="text-2xl font-headline font-bold text-white">{social.name}</h3>
                                            </div>
                                            <Button variant="outline" className="w-full mt-6 border-primary/50 text-white bg-transparent transition-all duration-300 hover:bg-primary hover:text-primary-foreground hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary">
                                                {social.cta}
                                            </Button>
                                        </Card>
                                    </a>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>


                {/* Map Section */}
                <motion.section 
                    className="py-20 sm:py-28"
                    variants={FADE_UP}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                >
                    <div className="container mx-auto px-4">
                        <div className="relative h-[400px] md:h-[500px] rounded-2xl overflow-hidden shadow-2xl shadow-primary/10">
                            <iframe
                                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3319.358424629918!2d73.0491761!3d33.6996732!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbfc9d1457283%3A0x7976c2572227f418!2sAsif%20Farid%20%26%20Company%20LLP%20(Tax%20Practitioners%2C%20Legal%20%26%20Corporate%20Advisors)!5e0!3m2!1sen!2s!4v1751719198275!5m2!1sen!2s"
                                width="100%"
                                height="100%"
                                style={{ border: 0 }}
                                allowFullScreen={true}
                                loading="lazy"
                                referrerPolicy="no-referrer-when-downgrade"
                                title="AFCO Office Location"
                                className="grayscale-[0.8] invert-[0.9] contrast-[0.9]"
                            ></iframe>
                        </div>
                    </div>
                </motion.section>
            </main>
            <Footer />
            <FloatingSocialMenu />
            <ScrollToTopButton />
        </div>
    );
}

    

    

    

