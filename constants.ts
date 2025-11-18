import { NewsItem, OlympiadEvent, ResourceItem, Subject, GalleryItem, SiteContent } from "./types";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  heroTitle: "Federation for International Students & Talents",
  heroSubtitle: "Fostering Intellectual Excellence. Join the global stage of academic competition and unlock your true potential.",
  missionTitle: "Our Mission",
  missionText: "The Federation for International Students & Talents (F.I.S.T.) is dedicated to identifying, nurturing, and celebrating young intellectual talent across the globe. \n\nWe believe that rigorous competition, combined with a supportive community, creates the perfect environment for academic growth. Our Olympiads in Mathematics, Science, and Technology push students to explore concepts deeply and creatively.",
  aboutImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
};

export const MOCK_GALLERY: GalleryItem[] = [
  {
    id: 'g1',
    title: '2023 Award Ceremony Highlights',
    type: 'video',
    url: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', // Placeholder for video thumbnail
    category: 'ceremony'
  },
  {
    id: 'g2',
    title: 'Gold Medalists Group Photo',
    type: 'image',
    url: 'https://images.unsplash.com/photo-1561489413-985b06da5bee?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'winners'
  },
  {
    id: 'g3',
    title: 'Best School Certificate',
    type: 'certificate',
    url: 'https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    category: 'winners'
  }
];

export const MOCK_NEWS: NewsItem[] = [
  {
    id: '1',
    title: 'F.I.S.T. Math Olympiad 2023 Results',
    date: '2023-10-15',
    summary: 'The results for the 2023 National Math Olympiad have been released. Congratulations to all participants!',
    content: 'We are proud to announce the winners of this year...',
    imageUrl: 'https://images.unsplash.com/photo-1606326608606-aa0b62935f2b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '2',
    title: 'International Physics Challenge Selection',
    date: '2023-11-01',
    summary: 'Top 50 students from the regional round have been selected for the national camp.',
    content: 'The annual Physics challenge will take place in...',
    imageUrl: 'https://images.unsplash.com/photo-1636466497217-26a8cbeaf0aa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: '3',
    title: 'New AI Categories Added to CS Olympiad',
    date: '2023-11-05',
    summary: 'Reflecting modern trends, we are introducing Machine Learning challenges.',
    content: 'Students will now face tasks involving neural networks...',
    imageUrl: 'https://images.unsplash.com/photo-1555255707-c07966088b7b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  }
];

export const MOCK_EVENTS: OlympiadEvent[] = [
  {
    id: 'e1',
    title: 'Winter Science Fair & Olympiad',
    date: '2023-12-10',
    location: 'Grand Hall, City Center',
    subject: Subject.CHEMISTRY,
    description: 'An exhibition of the best chemistry projects alongside the theoretical exam.',
    status: 'upcoming',
    type: 'competition'
  },
  {
    id: 'e2',
    title: 'Junior Coding Cup',
    date: '2023-11-20',
    location: 'Online Platform',
    subject: Subject.CS,
    description: 'A 48-hour hackathon for students under 15 to solve algorithmic problems.',
    status: 'upcoming',
    type: 'competition'
  },
  {
    id: 'e4',
    title: 'Math Workshop: Advanced Calculus',
    date: '2023-11-15',
    location: 'University Auditorium',
    subject: Subject.MATH,
    description: 'Guest lecture by Prof. A. Einstein on advanced integration techniques.',
    status: 'completed',
    type: 'workshop'
  }
];

export const MOCK_RESOURCES: ResourceItem[] = [
  {
    id: 'r1',
    title: '2022 Math Olympiad Finals Paper',
    type: 'paper',
    subject: Subject.MATH,
    description: 'Full question paper and answer key for the 2022 finals.',
  },
  {
    id: 'r2',
    title: 'Introduction to Organic Chemistry',
    type: 'video',
    subject: Subject.CHEMISTRY,
    description: 'A 2-hour deep dive into reaction mechanisms.',
  },
  {
    id: 'r3',
    title: 'Algorithm Design Manual',
    type: 'book',
    subject: Subject.CS,
    description: 'Recommended reading for the Junior Coding Cup.',
  }
];

export const TESTIMONIALS = [
  {
    name: "Sarah Jenkins",
    role: "Gold Medalist, 2022",
    quote: "The Olympiad changed my life. It pushed me to learn beyond the curriculum and connect with like-minded peers."
  },
  {
    name: "Mr. David Roberts",
    role: "Math Teacher, High School",
    quote: "A professionally organized event that truly challenges our students. The standard of questions is world-class."
  },
  {
    name: "Michael Chang",
    role: "Parent",
    quote: "Seeing my son receive his award on stage was a proud moment. The organization of the event was flawless."
  }
];