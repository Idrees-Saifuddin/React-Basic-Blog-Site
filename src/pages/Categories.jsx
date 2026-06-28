import { getCategories, posts } from '../data/posts';
import { Link } from 'react-router-dom';

const Categories = () => {
  const categories = getCategories();

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-4">
          Categories
        </h1>

        <p className="text-stone-600 text-lg mb-12 max-w-2xl">
          Browse articles by category. Each category contains carefully curated content to help you on your journey.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category) => {
            const categoryPosts = posts.filter(post => post.category === category.name);
            const latestPost = categoryPosts[0];

            return (
              <Link
                key={category.name}
                to={`/category/${encodeURIComponent(category.name)}`}
                className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative overflow-hidden">
                  {latestPost && (
                    <img
                      src={latestPost.image}
                      alt={category.name}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-2xl font-serif font-bold text-white">
                      {category.name}
                    </h3>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-stone-600 text-sm">
                      {category.count} {category.count === 1 ? 'article' : 'articles'}
                    </span>
                    <span className="text-stone-900 font-medium text-sm group-hover:underline">
                      Explore →
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Categories;
