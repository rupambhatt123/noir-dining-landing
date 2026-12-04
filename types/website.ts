export interface NavLink {
  title: string;
  path: string;
}

export interface CtaButton {
  text: string;
  path: string;
}

export interface SocialItem {
  name: string;
  url: string;
}

export interface CounterItem {
  id: number;
  value: string;
  label: string;
}

export interface MenuItem {
  id: number;
  category: string;
  name: string;
  price: string;
  desc: string;
}

export interface ChefMember {
  id: number;
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  image: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  avatar: string;
  quote: string;
}

export interface BlogPost {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
  image: string;
}

export interface HeaderVariant {
  logoImage: string;
  logoText: string;
  tagline: string;
  navLinks: NavLink[];
  ctaButton: CtaButton;
}

export interface BannerVariant {
  logoImage: string;
  logoText: string;
  tagline: string;
  backgroundImage: string;
  badge: string;
  title: string;
  subtitle: string;
  ctaButton: CtaButton;
  secondaryButton: CtaButton;
}

export interface AboutVariant {
  badge: string;
  titleLine1: string;
  titleHighlight: string;
  titleLine2: string;
  description: string;
  imagePrimary: string;
  imageSecondary: string;
  counters: CounterItem[];
}

export interface MenuVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  items: MenuItem[];
}

export interface TeamVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  members: ChefMember[];
}

export interface GalleryVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  items: GalleryItem[];
}

export interface TestimonialsVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  items: TestimonialItem[];
}

export interface BlogVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  posts: BlogPost[];
}

export interface ReservationVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  namePlaceholder: string;
  buttonText: string;
  successTitle: string;
  successMessage: string;
}

export interface ContactVariant {
  badge: string;
  title: string;
  titleHighlight: string;
  description: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  namePlaceholder: string;
  emailPlaceholder: string;
  messagePlaceholder: string;
  buttonText: string;
  successMessage: string;
}

export interface FooterVariant {
  brandName: string;
  tagline: string;
  logoImage: string;
  address: string;
  phone: string;
  email: string;
  navLinks: NavLink[];
  socials: SocialItem[];
  copyright: string;
  poweredByText: string;
  poweredByName: string;
  poweredByUrl: string;
}

export interface WebsiteData {
  common: {
    siteName: string;
    phone: string;
    email: string;
    address: string;
    socialLinks: {
      facebook: string;
      instagram: string;
      twitter: string;
      linkedin: string;
      youtube: string;
    };
  };
  categories: {
    Restaurant: {
      templateComponents: {
        "template-1": {
          shared: {
            Header: string;
            Footer: string;
          };
          pages: {
            home: {
              components: Array<{
                key: string;
                component: string;
              }>;
            };
          };
        };
      };
      sections: {
        Header: { variants: { NoirHeader1: HeaderVariant } };
        Banner: { variants: { NoirBanner1: BannerVariant } };
        About: { variants: { NoirAbout1: AboutVariant } };
        Menu: { variants: { NoirMenu1: MenuVariant } };
        Team: { variants: { NoirTeam1: TeamVariant } };
        Gallery: { variants: { NoirGallery1: GalleryVariant } };
        Testimonials: { variants: { NoirTestimonials1: TestimonialsVariant } };
        Blog: { variants: { NoirBlog1: BlogVariant } };
        Reservation: { variants: { NoirReservation1: ReservationVariant } };
        Contact: { variants: { NoirContact1: ContactVariant } };
        Footer: { variants: { NoirFooter1: FooterVariant } };
      };
    };
  };
}