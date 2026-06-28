import { Link } from 'react-router-dom';

const DiscussedPostCard = ({ post }) => {
  return (
    <Link to={`/blog/${post.id}`} className="block">
      <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group cursor-pointer">
        <div className="relative overflow-hidden h-36">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute top-2 right-2">
            <span className="flex items-center gap-1 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full text-xs font-semibold text-stone-900 shadow-sm">
              <svg className="w-3 h-3 text-rose-500" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              {post.likeCount}
            </span>
          </div>
        </div>

        <div className="p-4">
          <h3 className="text-sm font-serif font-semibold text-stone-900 leading-snug mb-2 group-hover:text-stone-700 transition line-clamp-2">
            {post.title}
          </h3>

          <div className="flex items-center justify-between pt-2 border-t border-stone-100">
            <span className="text-xs text-stone-500">
              {post.commentCount} comments
            </span>
            <span className="text-xs font-medium text-stone-900 group-hover:underline">
              Read →
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default DiscussedPostCard;
