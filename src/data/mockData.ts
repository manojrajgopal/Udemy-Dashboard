export interface Course {
  id: number
  title: string
  instructor: string
  rating: number
  reviews: number
  students: number
  price: number
  thumbnail: string
  isFeatured?: boolean
}

export interface Category {
  id: number
  name: string
  icon: string
  courseCount: number
}

export const featuredCourses: Course[] = [
  {
    id: 1,
    title: "The Complete Web Development Bootcamp",
    instructor: "Dr. Angela Yu",
    rating: 4.7,
    reviews: 150230,
    students: 580000,
    price: 89.99,
    thumbnail: "/images/course1.jpg",
    isFeatured: true,
  },
  {
    id: 2,
    title: "React - The Complete Guide 2024",
    instructor: "Maximilian Schwarzmüller",
    rating: 4.8,
    reviews: 98234,
    students: 420000,
    price: 94.99,
    thumbnail: "/images/course2.jpg",
    isFeatured: true,
  },
  {
    id: 3,
    title: "Node.js: The Complete Guide",
    instructor: "Mosh Hamedani",
    rating: 4.6,
    reviews: 75643,
    students: 310000,
    price: 79.99,
    thumbnail: "/images/course3.jpg",
    isFeatured: true,
  },
  {
    id: 4,
    title: "Python and Django Full Stack Web Developer Bootcamp",
    instructor: "Jose Portilla",
    rating: 4.5,
    reviews: 65432,
    students: 280000,
    price: 84.99,
    thumbnail: "/images/course4.jpg",
    isFeatured: true,
  },
]

export const categories: Category[] = [
  {
    id: 1,
    name: "Web Development",
    icon: "/images/category-icons/web-dev.png",
    courseCount: 1250,
  },
  {
    id: 2,
    name: "Data Science",
    icon: "/images/category-icons/data-science.png",
    courseCount: 890,
  },
  {
    id: 3,
    name: "Mobile Development",
    icon: "/images/category-icons/mobile-dev.png",
    courseCount: 670,
  },
  {
    id: 4,
    name: "Business",
    icon: "/images/category-icons/business.png",
    courseCount: 1540,
  },
  {
    id: 5,
    name: "Design",
    icon: "/images/category-icons/design.png",
    courseCount: 980,
  },
  {
    id: 6,
    name: "Marketing",
    icon: "/images/category-icons/marketing.png",
    courseCount: 760,
  },
  {
    id: 7,
    name: "Music",
    icon: "/images/category-icons/music.png",
    courseCount: 430,
  },
  {
    id: 8,
    name: "Photography",
    icon: "/images/category-icons/photography.png",
    courseCount: 520,
  },
]

export const allCourses: Course[] = [
  ...featuredCourses,
  {
    id: 5,
    title: "JavaScript Modern ES6+",
    instructor: "Brad Traversy",
    rating: 4.7,
    reviews: 43210,
    students: 195000,
    price: 69.99,
    thumbnail: "/images/course5.jpg",
  },
  {
    id: 6,
    title: "Vue.js - The Complete Guide",
    instructor: "Maximilian Schwarzmüller",
    rating: 4.8,
    reviews: 38765,
    students: 168000,
    price: 89.99,
    thumbnail: "/images/course1.jpg",
  },
  {
    id: 7,
    title: "Angular - The Complete Guide",
    instructor: "Maximilian Schwarzmüller",
    rating: 4.6,
    reviews: 29876,
    students: 142000,
    price: 79.99,
    thumbnail: "/images/course2.jpg",
  },
  {
    id: 8,
    title: "Full Stack Web Development with MongoDB",
    instructor: "Colt Steele",
    rating: 4.7,
    reviews: 51234,
    students: 234000,
    price: 74.99,
    thumbnail: "/images/course3.jpg",
  },
  {
    id: 9,
    title: "AWS Certified Solutions Architect",
    instructor: "Stephane Maarek",
    rating: 4.8,
    reviews: 67890,
    students: 287000,
    price: 94.99,
    thumbnail: "/images/course4.jpg",
  },
  {
    id: 10,
    title: "Machine Learning A-Z",
    instructor: "Kirill Eremenko",
    rating: 4.5,
    reviews: 45678,
    students: 176000,
    price: 84.99,
    thumbnail: "/images/course5.jpg",
  },
]
