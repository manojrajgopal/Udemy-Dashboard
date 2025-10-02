import { Category } from "../data/mockData"

interface CategoriesProps {
  categories: Category[]
}

export default function Categories({ categories }: CategoriesProps) {
  return (
    <section className="section">
      <div className="container">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center md:text-left">
          Top Categories
        </h2>
        <div className="flex space-x-6 overflow-x-auto pb-6 scrollbar-custom">
          {categories.map((category) => (
            <div key={category.id} className="category-card group">
              <div className="category-icon">
                <img
                  src={category.icon}
                  alt={category.name}
                  className="w-8 h-8 object-contain filter brightness-0 invert"
                />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2 group-hover:text-purple-600 transition-colors">
                {category.name}
              </h3>
              <p className="text-gray-500 text-sm">{category.courseCount} courses</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
