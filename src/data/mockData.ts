import type { Mentor, Course, User } from '../types';

export const currentUser: User = {
  id: '1',
  name: 'Alex Doe',
  email: 'alex.doe@example.com',
  avatar: 'https://images.pexels.com/photos/2379004/pexels-photo-2379004.jpeg?auto=compress&cs=tinysrgb&w=100&h=100&dpr=2',
  skills: ['React', 'JavaScript', 'Node.js', 'TypeScript']
};

export const mentors: Mentor[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    title: 'Senior Software Engineer',
    company: 'Google',
    rating: 4.9,
    menteeCount: 25,
    avatar: 'https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    skills: ['React', 'JavaScript', 'System Design', 'Frontend Architecture'],
    bio: 'Sarah is a passionate software engineer with over 10 years of experience building scalable and performant web applications. She specializes in frontend technologies and loves mentoring junior developers.',
    experience: [
      {
        title: 'Senior Software Engineer',
        company: 'Google',
        duration: '2021 - Present',
        description: 'Leading frontend architecture for Google Cloud Console, managing a team of 8 engineers.'
      },
      {
        title: 'Software Engineer',
        company: 'Facebook',
        duration: '2018 - 2021',
        description: 'Built key features for Facebook Ads Manager using React and GraphQL.'
      },
      {
        title: 'Frontend Developer',
        company: 'Airbnb',
        duration: '2016 - 2018',
        description: 'Developed user-facing features for Airbnb booking platform.'
      }
    ],
    availability: true
  },
  {
    id: '2',
    name: 'Michael Rodriguez',
    title: 'Product Manager',
    company: 'Spotify',
    rating: 4.7,
    menteeCount: 18,
    avatar: 'https://images.pexels.com/photos/3777931/pexels-photo-3777931.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    skills: ['Product Strategy', 'User Research', 'Data Analysis', 'Agile Methodologies'],
    bio: 'Michael has 8 years of product management experience, specializing in music streaming and user engagement. He has launched multiple successful features at Spotify.',
    experience: [
      {
        title: 'Senior Product Manager',
        company: 'Spotify',
        duration: '2020 - Present',
        description: 'Leading product strategy for Spotify Premium features and user retention.'
      },
      {
        title: 'Product Manager',
        company: 'Netflix',
        duration: '2017 - 2020',
        description: 'Managed recommendation algorithms and content discovery features.'
      }
    ],
    availability: true
  },
  {
    id: '3',
    name: 'Emily White',
    title: 'UX Design Lead',
    company: 'Airbnb',
    rating: 5.0,
    menteeCount: 12,
    avatar: 'https://images.pexels.com/photos/3763188/pexels-photo-3763188.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    skills: ['UX Design', 'Design Systems', 'User Research', 'Prototyping'],
    bio: 'Emily is a creative UX designer with a passion for creating intuitive and accessible user experiences. She has worked with various startups and Fortune 500 companies.',
    experience: [
      {
        title: 'UX Design Lead',
        company: 'Airbnb',
        duration: '2019 - Present',
        description: 'Leading design for host onboarding and property management tools.'
      },
      {
        title: 'Senior UX Designer',
        company: 'Uber',
        duration: '2016 - 2019',
        description: 'Designed key features for Uber driver and rider applications.'
      }
    ],
    availability: true
  },
  {
    id: '4',
    name: 'David Kim',
    title: 'Data Scientist',
    company: 'Netflix',
    rating: 4.6,
    menteeCount: 15,
    avatar: 'https://images.pexels.com/photos/3760790/pexels-photo-3760790.jpeg?auto=compress&cs=tinysrgb&w=150&h=150&dpr=2',
    skills: ['Machine Learning', 'Python', 'Data Analysis', 'Statistics'],
    bio: 'David specializes in machine learning and data science, with expertise in recommendation systems and predictive analytics.',
    experience: [
      {
        title: 'Senior Data Scientist',
        company: 'Netflix',
        duration: '2020 - Present',
        description: 'Building recommendation algorithms and content optimization models.'
      },
      {
        title: 'Data Scientist',
        company: 'Amazon',
        duration: '2017 - 2020',
        description: 'Developed fraud detection systems and customer segmentation models.'
      }
    ],
    availability: false
  }
];

export const courses: Course[] = [
  {
    id: '1',
    title: 'Advanced React Patterns',
    description: 'Deepen your React knowledge with advanced concepts like hooks, context, and performance optimization.',
    icon: '⚛️',
    difficulty: 'Advanced',
    duration: '8 weeks',
    students: 1250
  },
  {
    id: '2',
    title: 'Product Management Essentials',
    description: 'Learn the fundamentals of product management, from user research to launching your first product.',
    icon: '🎯',
    difficulty: 'Beginner',
    duration: '6 weeks',
    students: 890
  },
  {
    id: '3',
    title: 'System Design Mastery',
    description: 'Master the art of designing scalable systems and ace your technical interviews.',
    icon: '🏗️',
    difficulty: 'Advanced',
    duration: '10 weeks',
    students: 675
  },
  {
    id: '4',
    title: 'UX Research Methods',
    description: 'Learn various UX research methodologies to create user-centered designs.',
    icon: '🔍',
    difficulty: 'Intermediate',
    duration: '5 weeks',
    students: 420
  },
  {
    id: '5',
    title: 'JavaScript Fundamentals',
    description: 'Master the core concepts of JavaScript including ES6+, async programming, and DOM manipulation.',
    icon: '🟨',
    difficulty: 'Beginner',
    duration: '4 weeks',
    students: 2100
  },
  {
    id: '6',
    title: 'Node.js Backend Development',
    description: 'Build scalable backend applications with Node.js, Express, and database integration.',
    icon: '🟢',
    difficulty: 'Intermediate',
    duration: '7 weeks',
    students: 980
  },
  {
    id: '7',
    title: 'Data Science with Python',
    description: 'Learn data analysis, visualization, and machine learning using Python and popular libraries.',
    icon: '🐍',
    difficulty: 'Intermediate',
    duration: '12 weeks',
    students: 1560
  },
  {
    id: '8',
    title: 'DevOps Engineering',
    description: 'Master CI/CD, containerization, cloud platforms, and infrastructure automation.',
    icon: '⚙️',
    difficulty: 'Advanced',
    duration: '14 weeks',
    students: 720
  },
  {
    id: '9',
    title: 'Mobile App Development',
    description: 'Build cross-platform mobile apps using React Native and modern development practices.',
    icon: '📱',
    difficulty: 'Intermediate',
    duration: '9 weeks',
    students: 1340
  },
  {
    id: '10',
    title: 'Cybersecurity Fundamentals',
    description: 'Learn essential cybersecurity concepts, threat analysis, and security best practices.',
    icon: '🔒',
    difficulty: 'Beginner',
    duration: '6 weeks',
    students: 650
  },
  {
    id: '11',
    title: 'Cloud Architecture',
    description: 'Design and implement scalable cloud solutions using AWS, Azure, and Google Cloud.',
    icon: '☁️',
    difficulty: 'Advanced',
    duration: '11 weeks',
    students: 540
  },
  {
    id: '12',
    title: 'UI/UX Design Principles',
    description: 'Create beautiful and functional user interfaces with modern design principles and tools.',
    icon: '🎨',
    difficulty: 'Beginner',
    duration: '5 weeks',
    students: 1890
  }
];