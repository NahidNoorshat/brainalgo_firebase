import type { Service, Project, BlogPost, TeamMember } from './definitions';
import { Code, Smartphone, Megaphone, Palette } from 'lucide-react';

export const SERVICES: Service[] = [
  {
    slug: 'website-development',
    title: 'Website Development',
    description: 'Crafting responsive, high-performance websites that drive growth.',
    longDescription: 'Our website development process is tailored to your business needs. We focus on creating visually stunning, highly functional, and SEO-friendly websites. From corporate sites to complex e-commerce platforms, we build solutions that captivate users and deliver results. We utilize the latest technologies like Next.js, React, and serverless architectures to ensure your site is fast, scalable, and secure.',
    icon: Code,
    imageId: 'service-web-dev',
  },
  {
    slug: 'mobile-app-creation',
    title: 'Mobile App Creation',
    description: 'Building intuitive and engaging mobile apps for iOS and Android.',
    longDescription: 'We turn your ideas into powerful mobile applications for both iOS and Android platforms. Our team handles the entire lifecycle, from UI/UX design to development, testing, and App Store deployment. We build native and cross-platform apps that offer a seamless user experience, push notifications, and offline capabilities to keep your users engaged.',
    icon: Smartphone,
    imageId: 'service-mobile-app',
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies to expand your online reach.',
    longDescription: 'Boost your online presence with our comprehensive digital marketing services. We specialize in SEO, PPC advertising, content marketing, and social media management. Our data-driven approach ensures that every campaign is optimized for maximum ROI, helping you connect with your target audience and convert leads into loyal customers.',
    icon: Megaphone,
    imageId: 'service-digital-marketing',
  },
  {
    slug: 'branding-and-promotion',
    title: 'Branding & Promotion',
    description: 'Creating memorable brand identities that resonate with audiences.',
    longDescription: 'A strong brand is the foundation of a successful business. We help you build a memorable brand identity, from logo design and style guides to strategic messaging. Our promotion strategies ensure your brand stands out in a crowded marketplace, creating a lasting impression that fosters customer loyalty and recognition.',
    icon: Palette,
    imageId: 'service-branding',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: 'Zenith E-Commerce Platform',
    description: 'A scalable and feature-rich online marketplace for a leading retail brand.',
    service: 'Website Development',
    imageId: 'portfolio-1',
    url: '#',
  },
  {
    id: 2,
    title: 'Wanderlust Travel App',
    description: 'An intuitive mobile app for booking flights, hotels, and experiences on the go.',
    service: 'Mobile App Creation',
    imageId: 'portfolio-2',
    url: '#',
  },
  {
    id: 3,
    title: 'Innovate Corp. Rebranding',
    description: 'A complete brand overhaul including a new logo, visual identity, and market positioning strategy.',
    service: 'Branding & Promotion',
    imageId: 'portfolio-3',
    url: '#',
  },
  {
    id: 4,
    title: 'Growthify SEO Campaign',
    description: 'A targeted SEO and content marketing strategy that doubled organic traffic in six months.',
    service: 'Digital Marketing',
    imageId: 'portfolio-4',
    url: '#',
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: 'the-future-of-web-development-with-ai',
    title: 'The Future of Web Development with AI',
    description: 'Explore how artificial intelligence is revolutionizing the way we build websites and web applications.',
    author: 'Jane Doe',
    authorImageId: 'team-1',
    date: '2024-07-15',
    imageId: 'blog-1',
    content: 'The world of web development is on the cusp of a major transformation, thanks to the rapid advancements in Artificial Intelligence (AI). From automated code generation to intelligent testing and personalized user experiences, AI is not just a buzzword; it\'s a powerful tool that is reshaping our workflows and capabilities. In this post, we\'ll delve into the various ways AI is influencing web development and what it means for developers, businesses, and end-users.',
  },
  {
    slug: 'mastering-seo-in-2024-a-comprehensive-guide',
    title: 'Mastering SEO in 2024: A Comprehensive Guide',
    description: 'Stay ahead of the curve with these essential SEO strategies for the modern digital landscape.',
    author: 'John Smith',
    authorImageId: 'team-2',
    date: '2024-06-28',
    imageId: 'blog-2',
    content: 'Search Engine Optimization (SEO) is a constantly evolving field. What worked last year might not be as effective today. As we navigate 2024, it\'s crucial to understand the latest trends and algorithm updates to maintain and improve your search rankings. This guide covers everything from the importance of user experience and core web vitals to the rise of AI-driven search and semantic SEO. Let\'s explore the strategies that will help you dominate the search results.',
  },
  {
    slug: 'native-vs-cross-platform-choosing-the-right-app-strategy',
    title: 'Native vs. Cross-Platform: Choosing the Right App Strategy',
    description: 'A deep dive into the pros and cons of native and cross-platform development for your next mobile app.',
    author: 'Emily White',
    authorImageId: 'team-3',
    date: '2024-06-10',
    imageId: 'blog-3',
    content: 'When planning a new mobile app, one of the most critical decisions is the development approach: should you go native, or opt for a cross-platform solution? Each path has its own set of advantages and disadvantages related to performance, cost, development time, and user experience. In this article, we break down the key differences to help you make an informed decision that aligns with your business goals and project requirements.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    name: 'Jane Doe',
    role: 'CEO & Lead Strategist',
    bio: 'With over 15 years in the tech industry, Jane drives the vision of Brainalgoit, ensuring every project is delivered with precision and innovation.',
    imageId: 'team-1',
  },
  {
    id: 2,
    name: 'John Smith',
    role: 'Head of Engineering',
    bio: 'John leads our talented development team, transforming complex challenges into elegant, high-performance digital solutions.',
    imageId: 'team-2',
  },
  {
    id: 3,
    name: 'Emily White',
    role: 'Creative Director',
    bio: 'Emily\'s passion for design and user experience is at the heart of our branding and UI/UX services, creating identities that captivate and engage.',
    imageId: 'team-3',
  },
];
