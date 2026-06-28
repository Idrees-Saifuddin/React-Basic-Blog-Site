import { posts } from '../data/posts';
import BlogCard from '../components/BlogCard';

const Blog = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-8">
          All Posts
        </h1>

        <p className="text-stone-600 text-lg mb-12 max-w-2xl">
          Browse through our collection of articles on self-love, relationships, wellness, and lifestyle.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
