
import Image from 'next/image';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Briefcase,
  Building2,
  Gem,
  Landmark,
  Mail,
  Phone,
  ShieldCheck,
  Sprout,
  Wallet,
  Crown,
  Target,
  Eye,
  HeartHandshake,
  CheckCircle,
  Users,
  Smartphone,
  Globe,
  Moon,
  TrendingUp,
  Lightbulb,
  Zap
} from 'lucide-react';
import ThreeDeeCharacter from '@/components/3d-character';
import React from 'react';

export default async function Home() {
  const services = [
    {
      icon: Wallet,
      title: 'Personal Banking',
      description:
        'Comprehensive solutions for your personal financial needs, from savings accounts to personal loans.',
      shape: 'Sphere',
    },
    {
      icon: Landmark,
      title: 'Business Banking',
      description:
        'Supporting small to medium enterprises with tailored financial products and advisory services.',
      shape: 'Box',
    },
    {
      icon: Sprout,
      title: 'Wealth Management',
      description:
        'Grow your wealth with our expert advisors and a wide range of investment opportunities.',
      shape: 'Cone',
    },
    {
      icon: ShieldCheck,
      title: 'Insurance',
      description:
        'Protect what matters most with our flexible and reliable insurance products for you and your family.',
      shape: 'Cylinder',
    },
    {
      icon: Smartphone,
      title: 'Digital Banking',
      description: 'Bank anytime, anywhere with our secure and user-friendly mobile and internet banking platforms.',
      shape: 'Tetrahedron'
    },
    {
      icon: Globe,
      title: 'International Banking',
      description: 'Seamless cross-border transactions, foreign currency accounts, and trade finance solutions.',
      shape: 'Octahedron'
    }
  ];

  const collections = [
    {
      icon: Crown,
      title: 'Premier Banking',
      description: 'Exclusive services, priority access, and personalized financial strategies for our premier clients.',
      badge: 'Exclusive'
    },
    {
      icon: Gem,
      title: 'Global Investment Funds',
      description: 'Access a curated selection of international funds to diversify your portfolio and maximize returns.',
      badge: 'High Growth'
    },
    {
      icon: Moon,
      title: 'Syariah Wealth Management',
      description: 'Align your investments with your values through our Sharia-compliant wealth management solutions.',
      badge: 'Ethical'
    }
  ];

  const testimonials = [
    {
      name: 'Andi Susanto',
      role: 'SME Owner',
      quote:
        'OCBC NISP has been a true partner in my business growth. Their digital banking solutions are seamless and have saved me countless hours.',
    },
    {
      name: 'Rina Wijaya',
      role: 'Young Professional',
      quote:
        'Managing my finances has never been easier. The mobile app is intuitive, and their investment advice has been invaluable for my future planning.',
    },
    {
        name: 'Budi Hartono',
        role: 'Family Man',
        quote:
          'From our home loan to our children\'s education savings, OCBC NISP has provided us with security and peace of mind. Their customer service is top-notch.',
    },
    {
        name: 'Dewi Lestari',
        role: 'Investor',
        quote:
          'The wealth management team at OCBC NISP has been instrumental in helping me achieve my financial goals. Their insights and personalized strategies are second to none.',
    },
  ];

  const faqItems = [
    {
      question: "How do I open an account with OCBC NISP?",
      answer: "You can open an account easily through our mobile app, Nyala by OCBC NISP, or by visiting one of our 340 branches across Indonesia. You'll need a valid ID (KTP) and to follow a few simple steps."
    },
    {
      question: "What are the benefits of Premier Banking?",
      answer: "Premier Banking offers a range of exclusive benefits, including a dedicated Relationship Manager, preferential rates, and access to exclusive lifestyle privileges and investment opportunities."
    },
    {
      question: "Is my money safe with OCBC NISP?",
      answer: "Yes, your security is our top priority. Bank OCBC NISP is a member of the Indonesia Deposit Insurance Corporation (LPS), which guarantees your savings. We also employ the latest security technology to protect your accounts."
    },
    {
      question: "How can I apply for a loan?",
      answer: "You can explore our loan products, including personal loans, mortgages, and business loans, on our website or mobile app. The application process is streamlined for your convenience, with options to apply online or in-branch."
    },
    {
        question: "Can I access my account from overseas?",
        answer: "Absolutely. Our digital banking platforms are accessible globally, allowing you to manage your finances from anywhere in the world. We recommend informing us of your travel plans to ensure uninterrupted service."
    }
  ];

  const partners = [
    { name: 'Partner One', hint: 'corporate building' },
    { name: 'Partner Two', hint: 'technology circuit' },
    { name: 'Partner Three', hint: 'finance graph' },
    { name: 'Partner Four', hint: 'global network' },
  ];
  
  const coreValues = [
    {
        icon: Users,
        title: 'Customer First',
        description: 'We prioritize our customers\' needs, striving to exceed their expectations with every interaction.'
    },
    {
        icon: CheckCircle,
        title: 'Integrity',
        description: 'We uphold the highest standards of honesty and ethics in all our dealings.'
    },
    {
        icon: HeartHandshake,
        title: 'Teamwork',
        description: 'We collaborate and support one another to achieve common goals and deliver the best results.'
    }
  ];

  const careerBenefits = [
    {
      icon: TrendingUp,
      title: 'Career Growth',
      description: 'We invest in your professional development with continuous learning opportunities and clear career paths.'
    },
    {
      icon: Lightbulb,
      title: 'Innovative Culture',
      description: 'Be at the forefront of financial technology and work on projects that make a real impact.'
    },
    {
      icon: Zap,
      title: 'Dynamic Environment',
      description: 'Join a vibrant and collaborative workplace that values creativity and teamwork.'
    }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-1">
        <section
          id="home"
          className="relative w-full h-[100vh] flex items-center justify-center overflow-hidden"
        >
          <div className="absolute inset-0">
             <ThreeDeeCharacter shape="TorusKnot" />
          </div>
          <div className="relative z-10 text-center text-primary-foreground p-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tighter !text-white [text-shadow:_0_2px_4px_rgb(0_0_0_/_40%)]">
              OCBC NISP Interactive
            </h1>
            <p className="max-w-2xl mx-auto mt-4 text-lg md:text-xl !text-white [text-shadow:_0_1px_2px_rgb(0_0_0_/_40%)]">
              Experience the future of banking with our dynamic and interactive
              digital platform.
            </p>
          </div>
        </section>

        <section id="about" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <Badge variant="outline" className="mb-4">About Us</Badge>
                <h2 className="text-3xl font-bold tracking-tight">
                  A Legacy of Trust, A Future of Innovation
                </h2>
                <p className="mt-4 text-muted-foreground">
                  Established on April 4, 1941, in Bandung, Bank OCBC NISP is
                  the fourth oldest bank in Indonesia. With a rich history of
                  serving small and medium enterprises, we have grown into a
                  solid and reliable financial institution. As part of the
                  OCBC Bank-Singapore group, we are committed to strengthening
                  our infrastructure and leveraging technology to provide the
                  best service to our customers across 61 cities in
                  Indonesia.
                </p>
                <div className="mt-8 space-y-6">
                    <div>
                        <h3 className="flex items-center gap-2 text-xl font-semibold">
                            <Target className="h-6 w-6 text-primary" />
                            Our Mission
                        </h3>
                        <p className="mt-2 text-muted-foreground">To empower individuals and businesses to achieve their financial aspirations by providing innovative, reliable, and accessible banking solutions.</p>
                    </div>
                     <div>
                        <h3 className="flex items-center gap-2 text-xl font-semibold">
                            <Eye className="h-6 w-6 text-primary" />
                            Our Vision
                        </h3>
                        <p className="mt-2 text-muted-foreground">To be the most trusted and progressive financial partner, creating lasting value for our customers, employees, and the community.</p>
                    </div>
                </div>
              </div>
              <div className="relative h-80 rounded-lg overflow-hidden shadow-xl">
                 <ThreeDeeCharacter shape="Dodecahedron" />
              </div>
            </div>
             <div className="mt-20 text-center">
                <h3 className="text-2xl font-bold tracking-tight">Our Core Values</h3>
                <p className="mt-2 max-w-2xl mx-auto text-muted-foreground">
                    The principles that guide our actions and define our culture.
                </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
                {coreValues.map((value, index) => (
                    <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                        <CardHeader>
                            <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit">
                                <value.icon className="h-8 w-8" />
                            </div>
                            <CardTitle className="mt-4">{value.title}</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <p className="text-muted-foreground">{value.description}</p>
                        </CardContent>
                    </Card>
                ))}
            </div>
          </div>
        </section>

        <section id="services" className="py-16 md:py-24 bg-secondary">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <Badge variant="outline" className="mb-4">Our Services</Badge>
              <h2 className="text-3xl font-bold tracking-tight">
                Financial Solutions for Every Stage of Life
              </h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
                We provide a wide array of financial services to meet the
                diverse needs of our customers.
              </p>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-12">
              {services.map((service, index) => (
                <Card key={index} className="text-center shadow-lg hover:shadow-xl transition-shadow duration-300">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 text-primary rounded-full p-3 w-fit">
                      <service.icon className="h-8 w-8" />
                    </div>
                    <CardTitle className="mt-4">{service.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                     <div className="relative h-40 w-full mb-4">
                        <ThreeDeeCharacter shape={service.shape as any} />
                     </div>
                    <p className="text-muted-foreground">{service.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="collections" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                     <div>
                        <Badge variant="outline" className="mb-4">Collections</Badge>
                        <h2 className="text-3xl font-bold tracking-tight">Featured Products & Offerings</h2>
                        <p className="mt-4 text-muted-foreground">
                            Discover our premium selection of products designed for discerning clients who seek exceptional value.
                        </p>
                        <div className="grid md:grid-cols-1 gap-8 mt-12 max-w-4xl">
                            {collections.map((collection, index) => (
                                <Card key={index} className="shadow-lg hover:shadow-xl transition-shadow duration-300 flex flex-col">
                                    <CardHeader>
                                        <div className="flex items-center justify-between">
                                            <div className="flex items-center gap-4">
                                                <div className="bg-primary/10 text-primary rounded-full p-3 w-fit">
                                                    <collection.icon className="h-8 w-8" />
                                                </div>
                                                <CardTitle>{collection.title}</CardTitle>
                                            </div>
                                            <Badge variant="secondary">{collection.badge}</Badge>
                                        </div>
                                    </CardHeader>
                                    <CardContent className="flex-grow">
                                        <p className="text-muted-foreground">{collection.description}</p>
                                    </CardContent>
                                    <CardFooter>
                                        <Button variant="link" className="p-0 h-auto">Learn More →</Button>
                                    </CardFooter>
                                </Card>
                            ))}
                        </div>
                     </div>
                     <div className="relative h-96">
                        <ThreeDeeCharacter shape="Torus" />
                     </div>
                </div>
            </div>
        </section>

        <section id="testimonials" className="py-16 md:py-24 bg-secondary">
            <div className="container mx-auto px-4">
                 <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div className="relative h-96">
                        <ThreeDeeCharacter shape="Icosahedron" />
                    </div>
                    <div>
                        <div className="text-center md:text-left">
                            <Badge variant="outline" className="mb-4">Testimonials</Badge>
                            <h2 className="text-3xl font-bold tracking-tight">What Our Customers Say</h2>
                        </div>
                        <div className="grid lg:grid-cols-1 gap-8 mt-12">
                            {testimonials.map((testimonial, index) => (
                            <Card key={index} className="bg-background border-0 shadow-lg">
                                <CardContent className="pt-6">
                                <p className="italic">"{testimonial.quote}"</p>
                                </CardContent>
                                <CardFooter className="flex flex-col items-start">
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                                </CardFooter>
                            </Card>
                            ))}
                        </div>
                    </div>
                 </div>
            </div>
        </section>
        
        <section id="partners" className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="text-center">
              <h2 className="text-3xl font-bold tracking-tight text-center">Our Valued Partners</h2>
              <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">We collaborate with leading organizations to bring you the best financial services.</p>
            </div>
             <div className="relative h-48 my-12">
                <ThreeDeeCharacter shape="Tetrahedron" />
             </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {partners.map((partner) => (
                 <div key={partner.name} className="flex justify-center">
                  <Image src={`https://placehold.co/200x100.png`} alt={partner.name} width={150} height={75} className="grayscale hover:grayscale-0 transition-all" data-ai-hint={partner.hint} />
                 </div>
              ))}
            </div>
          </div>
        </section>
        
        <section id="faq" className="py-16 md:py-24 bg-secondary">
           <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="text-center md:text-left max-w-3xl">
                            <Badge variant="outline" className="mb-4">FAQ</Badge>
                            <h2 className="text-3xl font-bold tracking-tight">Frequently Asked Questions</h2>
                        </div>
                        <Accordion type="single" collapsible className="w-full mt-12">
                            {faqItems.map((item, index) => (
                                <AccordionItem key={index} value={`item-${index+1}`}>
                                    <AccordionTrigger className="text-left">{item.question}</AccordionTrigger>
                                    <AccordionContent className="text-muted-foreground">
                                        {item.answer}
                                    </AccordionContent>
                                </AccordionItem>
                            ))}
                        </Accordion>
                    </div>
                     <div className="relative h-96">
                        <ThreeDeeCharacter shape="Octahedron" />
                     </div>
                </div>
            </div>
        </section>

        <section id="careers" className="relative py-16 md:py-24 text-center overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <ThreeDeeCharacter shape="TorusKnot" />
            </div>
            <div className="relative container mx-auto px-4 bg-primary/80 backdrop-blur-sm py-12 rounded-xl text-primary-foreground">
                <Briefcase className="h-12 w-12 mx-auto mb-4" />
                <h2 className="text-3xl font-bold tracking-tight">Join Our Team</h2>
                <p className="mt-4 max-w-2xl mx-auto">
                    Be part of a dynamic team that is shaping the future of banking. We are looking for passionate individuals to grow with us and drive innovation in the financial industry.
                </p>
                <div className="grid md:grid-cols-3 gap-8 mt-12 text-left">
                  {careerBenefits.map((benefit, index) => (
                     <Card key={index} className="bg-primary/20 border-primary-foreground/30 text-primary-foreground">
                       <CardHeader className="flex flex-row items-center gap-4">
                         <benefit.icon className="h-8 w-8" />
                         <CardTitle className="text-lg">{benefit.title}</CardTitle>
                       </CardHeader>
                       <CardContent>
                         <p className="text-sm">{benefit.description}</p>
                       </CardContent>
                     </Card>
                  ))}
                </div>
                <Button variant="secondary" size="lg" className="mt-12">View Open Positions</Button>
            </div>
        </section>

        <section id="contact" className="py-16 md:py-24">
            <div className="container mx-auto px-4">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <div>
                        <div className="text-center md:text-left">
                            <Badge variant="outline" className="mb-4">Contact Us</Badge>
                            <h2 className="text-3xl font-bold tracking-tight">Get In Touch</h2>
                            <p className="mt-4 max-w-2xl text-muted-foreground">
                                Have questions? Our team is here to help. Reach out to us through any of the channels below.
                            </p>
                        </div>
                        <div className="grid md:grid-cols-2 gap-8 mt-12 text-center max-w-4xl">
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <Phone className="h-8 w-8 mx-auto text-primary" />
                                </CardHeader>
                                <CardContent>
                                    <h3 className="font-semibold">Call Us</h3>
                                    <p className="text-muted-foreground">1500-999</p>
                                </CardContent>
                            </Card>
                            <Card className="shadow-lg">
                                <CardHeader>
                                    <Mail className="h-8 w-8 mx-auto text-primary" />
                                </CardHeader>
                                <CardContent>
                                    <h3 className="font-semibold">Email Us</h3>
                                    <p className="text-muted-foreground">tanyajawab@ocbcnisp.com</p>
                                </CardContent>
                            </Card>
                             <Card className="shadow-lg md:col-span-2">
                                <CardHeader>
                                    <Building2 className="h-8 w-8 mx-auto text-primary" />
                                </CardHeader>
                                <CardContent>
                                    <h3 className="font-semibold">Head Office</h3>
                                    <p className="text-muted-foreground">OCBC NISP Tower, Jl. Prof. Dr. Satrio Kav. 25, Jakarta</p>
                                </CardContent>
                            </Card>
                        </div>
                    </div>
                    <div className="relative h-96">
                        <ThreeDeeCharacter shape="Ring" />
                    </div>
                </div>
            </div>
        </section>
      </main>
    </div>
  );
}
