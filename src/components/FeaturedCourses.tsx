import { Course } from "../data/mockData"
import { formatNumber, formatPrice } from "../utils/formatters"

interface FeaturedCoursesProps {
  courses: Course[]
}

export default function FeaturedCourses({ courses }: FeaturedCoursesProps) {
  return (
    <section className="section bg-gradient-gray">
      <div className="container">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center md:text-left">
          Featured Courses
        </h2>
        <div className="grid-auto-fit">
          {courses.map((course) => (
            <div key={course.id} className="course-card group">
              {course.isFeatured && <div className="course-card-badge">Featured</div>}
              <div className="overflow-hidden">
                <img src={course.thumbnail} alt={course.title} className="course-card-image" />
              </div>
              <div className="p-6">
                <h3 className="font-semibold text-lg text-gray-900 mb-3 line-clamp-2 group-hover:text-purple-600 transition-colors">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm mb-3">{course.instructor}</p>
                <div className="flex items-center mb-3">
                  <span className="text-yellow-500 font-bold mr-2">{course.rating}</span>
                  <div className="rating-stars">
                    {"★".repeat(Math.floor(course.rating))}
                    {"☆".repeat(5 - Math.floor(course.rating))}
                  </div>
                  <span className="text-gray-500 text-sm ml-2">
                    ({formatNumber(course.reviews)})
                  </span>
                </div>
                <p className="text-gray-500 text-sm mb-4">
                  {formatNumber(course.students)} students
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-gray-900">
                    {formatPrice(course.price)}
                  </span>
                  <button className="btn btn-primary btn-sm">Enroll Now</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
