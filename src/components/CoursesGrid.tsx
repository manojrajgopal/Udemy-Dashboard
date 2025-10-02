import { Course } from "../data/mockData"
import { formatNumber, formatPrice } from "../utils/formatters"

interface CoursesGridProps {
  courses: Course[]
}

export default function CoursesGrid({ courses }: CoursesGridProps) {
  return (
    <section className="py-8 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Recommended for You</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {courses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300"
            >
              <img src={course.thumbnail} alt={course.title} className="w-full h-40 object-cover" />
              <div className="p-4">
                <h3 className="font-semibold text-md text-gray-900 mb-2 line-clamp-2">
                  {course.title}
                </h3>
                <p className="text-gray-600 text-sm mb-2">{course.instructor}</p>
                <div className="flex items-center mb-2">
                  <span className="text-yellow-500 font-bold mr-1">{course.rating}</span>
                  <div className="flex text-yellow-400 text-sm">
                    {"★".repeat(Math.floor(course.rating))}
                    {"☆".repeat(5 - Math.floor(course.rating))}
                  </div>
                  <span className="text-gray-500 text-sm ml-2">
                    ({formatNumber(course.reviews)})
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-gray-900">
                    {formatPrice(course.price)}
                  </span>
                  {course.isFeatured && (
                    <span className="bg-purple-100 text-purple-800 text-xs px-2 py-1 rounded-full">
                      Featured
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
