import { Link } from 'react-router-dom';

const BlogListing = ({ post }) => {
  return (
    <Link to={`/blog/${post.id}`} className="block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer h-full">
        <div className="relative overflow-hidden">
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-medium text-stone-700 rounded-full">
              {post.category}
            </span>
          </div>
        </div>

        <div className="p-6">
            
          <p className="text-stone-600 text-sm mb-4 line-clamp-2">
            {post.category}
          </p>
          <h3 className="text-xl font-serif font-semibold mb-3 text-stone-900 leading-snug group-hover:text-stone-700 transition">
            {post.title}
          </h3>
        </div>
      </div>
    </Link>
  );
};

export default BlogListing;
