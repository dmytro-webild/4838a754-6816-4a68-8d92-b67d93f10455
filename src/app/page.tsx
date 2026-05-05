"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqDouble from '@/components/sections/faq/FaqDouble';
import FeatureCardTwentyFive from '@/components/sections/feature/FeatureCardTwentyFive';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroSplitTestimonial from '@/components/sections/hero/HeroSplitTestimonial';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import TextAbout from '@/components/sections/about/TextAbout';
import { Award, Building, Eye, FileText, Headphones, Home, ShieldCheck, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="shift-hover"
        defaultTextAnimation="background-highlight"
        borderRadius="soft"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="grid"
        cardStyle="glass-elevated"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleApple
      navItems={[
        {
          name: "الرئيسية",
          id: "hero",
        },
        {
          name: "خدماتنا",
          id: "services",
        },
        {
          name: "الأسئلة الشائعة",
          id: "faq",
        },
        {
          name: "اتصل بنا",
          id: "contact",
        },
      ]}
      brandName="دار مصر العقارية"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroSplitTestimonial
      background={{
        variant: "radial-gradient",
      }}
      title="دار مصر العقارية: شريكك الموثوق في عالم العقارات"
      description="نقدم خدمات متكاملة في بيع وشراء وتأجير الوحدات السكنية، مع التخصص في تقديمات الإسكان الاجتماعي وإنهاء كافة الإجراءات القانونية بكل سهولة."
      testimonials={[
        {
          name: "أحمد محمود",
          handle: "@ahmed_m",
          testimonial: "خدمة ممتازة، ساعدوني في الحصول على وحدة في الإسكان الاجتماعي بكل سرعة واحترافية.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/office-administrator-discusses-transactional-details-with-financial-broker_482257-123292.jpg?_wi=1",
          imageAlt: "luxury real estate agency modern office",
        },
        {
          name: "سارة علي",
          handle: "@sarah_a",
          testimonial: "تجربة رائعة في شراء شقتي الأولى. شكراً دار مصر على الأمانة والشفافية.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/business-person-planning-alternative-energies_23-2149205428.jpg?_wi=1",
          imageAlt: "luxury real estate agency modern office",
        },
        {
          name: "خالد إبراهيم",
          handle: "@khaled_i",
          testimonial: "أنصح الجميع بالتعامل معهم، سرعة في الإجراءات ومتابعة دائمة لكل التفاصيل القانونية.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-man-formal-shirt-tie-working-office_1098-20585.jpg?_wi=1",
          imageAlt: "luxury real estate agency modern office",
        },
        {
          name: "ياسر فهمي",
          handle: "@yasser_f",
          testimonial: "فريق عمل محترف ويدرك تماماً تعقيدات الإسكان الاجتماعي.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-cheerful-couple-holding-new-house-keys_1163-5216.jpg?_wi=1",
          imageAlt: "luxury real estate agency modern office",
        },
        {
          name: "نورهان هشام",
          handle: "@nourhan_h",
          testimonial: "تعامل راقي وشفافية مطلقة في كل خطوة، شكراً لكم.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-businessman-talking-partner_1262-1998.jpg?_wi=1",
          imageAlt: "luxury real estate agency modern office",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/office-administrator-discusses-transactional-details-with-financial-broker_482257-123292.jpg?_wi=2"
      imageAlt="مكتب دار مصر العقارية"
      mediaAnimation="blur-reveal"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/employee-preparing-important-meeting_482257-80870.jpg",
          alt: "موظف في دار مصر",
        },
        {
          src: "http://img.b2bpic.net/free-photo/man-standing-front-building-holding-mobile-phone-hand-talking-loudspeaker_23-2147972812.jpg",
          alt: "مستشار عقاري",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-architect-front-building_23-2147702104.jpg",
          alt: "معماري في موقع العمل",
        },
        {
          src: "http://img.b2bpic.net/free-photo/modern-indian-man-goes-business-meeting-him-modern-building_496169-2898.jpg",
          alt: "عميل سعيد",
        },
        {
          src: "http://img.b2bpic.net/free-photo/office-administrator-discusses-transactional-details-with-financial-broker_482257-123292.jpg",
          alt: "مدير الفرع",
        },
      ]}
      marqueeItems={[
        {
          type: "text-icon",
          text: "خدمات موثوقة",
          icon: ShieldCheck,
        },
        {
          type: "text-icon",
          text: "خبرة واسعة",
          icon: Award,
        },
        {
          type: "text-icon",
          text: "إجراءات سريعة",
          icon: Zap,
        },
        {
          type: "text-icon",
          text: "دعم متواصل",
          icon: Headphones,
        },
        {
          type: "text-icon",
          text: "شفافية تامة",
          icon: Eye,
        },
      ]}
    />
  </div>

  <div id="about" data-section="about">
      <TextAbout
      useInvertedBackground={false}
      title="من نحن؟"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardTwentyFive
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      features={[
        {
          title: "بيع وشراء وتأجير",
          description: "توفير فرص سكنية وتجارية مميزة مع ضمان حقوق الطرفين.",
          icon: Home,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/young-cheerful-couple-holding-new-house-keys_1163-5216.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/modern-architecture-with-rhythm-balconies-urban-style_169016-69191.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/office-administrator-discusses-transactional-details-with-financial-broker_482257-123292.jpg?_wi=3",
          imageAlt: "apartment building exterior residential",
        },
        {
          title: "خدمات الإسكان الاجتماعي",
          description: "التقديم الاحترافي على وحدات الإسكان الاجتماعي وزيادة فرص قبول ملفك.",
          icon: Building,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/business-person-planning-alternative-energies_23-2149205428.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/business-person-planning-alternative-energies_23-2149205445.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/unrecognizable-man-formal-shirt-tie-working-office_1098-20585.jpg?_wi=2",
          imageAlt: "apartment building exterior residential",
        },
        {
          title: "الإجراءات القانونية",
          description: "تغيير محل الإقامة، استخراج شهادات الدخل المعتمدة، والتقديم على وزارة الإسكان.",
          icon: FileText,
          mediaItems: [
            {
              imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-businessman-talking-partner_1262-1998.jpg?_wi=2",
            },
            {
              imageSrc: "http://img.b2bpic.net/free-photo/lawyer-filling-document_23-2147984144.jpg",
            },
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/dealership-concept-bank-concept-toned-sales-manager-ready-give-key-young-couple-love-after-signing-agreement-contract-purchase-sale_549566-193.jpg?_wi=1",
          imageAlt: "apartment building exterior residential",
        },
      ]}
      title="خدماتنا المتميزة"
      description="نغطي كافة الجوانب العقارية لنوفر عليك عناء البحث والإجراءات الحكومية."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={false}
      title="إنجازاتنا في أرقام"
      tag="لماذا دار مصر؟"
      metrics={[
        {
          id: "m1",
          value: "500+",
          description: "عملية ناجحة",
        },
        {
          id: "m2",
          value: "200+",
          description: "ملف إسكان اجتماعي مقبول",
        },
        {
          id: "m3",
          value: "100%",
          description: "رضا عملاء",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "محمد علي",
          role: "عميل سابق",
          testimonial: "أمانة عالية واحترافية في التعامل، شكراً دار مصر.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-senior-businessman-talking-partner_1262-1998.jpg?_wi=3",
        },
        {
          id: "2",
          name: "منى حسن",
          role: "عميلة حالية",
          testimonial: "وفروا علي الكثير من الوقت والجهد في إجراءات الإسكان.",
          imageSrc: "http://img.b2bpic.net/free-photo/dealership-concept-bank-concept-toned-sales-manager-ready-give-key-young-couple-love-after-signing-agreement-contract-purchase-sale_549566-193.jpg?_wi=2",
        },
        {
          id: "3",
          name: "إبراهيم محمود",
          role: "عميل سابق",
          testimonial: "أفضل مكتب عقاري تعاملت معه من حيث المتابعة.",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-couple-talking-real-estate-agent_23-2150322087.jpg",
        },
        {
          id: "4",
          name: "يوسف عادل",
          role: "عميل سابق",
          testimonial: "شكراً لمصداقيتكم في تسليم الوحدات.",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-relaxed-mature-business-man-standing-office-cafe-leaning-counter-holding-jacket-shoulder_74855-15162.jpg",
        },
        {
          id: "5",
          name: "مريم سعيد",
          role: "عميلة حالية",
          testimonial: "خدمة أكثر من رائعة، فريق عمل متعاون جداً.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-happy-couple-shaking-hands-with-real-estate-agent-while-buying-new-apartment_637285-6109.jpg",
        },
      ]}
      title="آراء عملائنا"
      description="نحن فخورون بثقة عملائنا في خدماتنا العقارية والقانونية عبر مختلف محافظات مصر."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqDouble
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "q1",
          title: "هل تقدمون خدمات الإسكان لجميع المحافظات؟",
          content: "نعم، نقدم خدماتنا في كافة أنحاء جمهورية مصر العربية.",
        },
        {
          id: "q2",
          title: "كيف أضمن خصوصية بياناتي؟",
          content: "بياناتك سرية تماماً وتستخدم فقط لإتمام الإجراءات العقارية المطلوبة.",
        },
        {
          id: "q3",
          title: "ما هي الأوراق المطلوبة لاستخراج شهادة الدخل؟",
          content: "سنتواصل معك فور تسجيل بياناتك لتوضيح القائمة الكاملة للأوراق المطلوبة حسب حالتك الوظيفية.",
        },
      ]}
      title="الأسئلة الشائعة"
      faqsAnimation="slide-up"
      description="إجابات على أهم الاستفسارات حول خدماتنا العقارية والإسكان الاجتماعي."
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "radial-gradient",
      }}
      tag="اتصل بنا"
      title="جاهز للبدء؟ سجل بياناتك الآن"
      description="املأ نموذج الحجز وسيقوم فريق دار مصر العقارية بالتواصل معك فوراً لمساعدتك في تحقيق هدفك العقاري."
      buttons={[
        {
          text: "احجز استشارتك الآن",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "خدماتنا",
          items: [
            {
              label: "البيع والشراء",
              href: "#",
            },
            {
              label: "الإسكان الاجتماعي",
              href: "#",
            },
            {
              label: "إجراءات قانونية",
              href: "#",
            },
          ],
        },
        {
          title: "اتصل بنا",
          items: [
            {
              label: "الواتساب",
              href: "#",
            },
            {
              label: "الفيسبوك",
              href: "#",
            },
            {
              label: "01000000000",
              href: "tel:01000000000",
            },
          ],
        },
      ]}
      logoText="دار مصر العقارية"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
