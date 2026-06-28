import { useParams } from 'react-router-dom';
import { getPostsByCategory, posts } from '../data/posts';
import BlogCard from '../components/BlogCard';

const CategoryDetail = () => {
  const { categoryName } = useParams();
  const decodedCategoryName = decodeURIComponent(categoryName);
  const categoryPosts = getPostsByCategory(decodedCategoryName);

  if (categoryPosts.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-bold text-stone-900 mb-4">Category not found</h1>
          <p className="text-stone-600">The category you're looking for doesn't exist or has no posts yet.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-4">
          {decodedCategoryName}
        </h1>

        <p className="text-stone-600 text-lg mb-12">
          {categoryPosts.length} {categoryPosts.length === 1 ? 'article' : 'articles'} in this category
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default CategoryDetail;
