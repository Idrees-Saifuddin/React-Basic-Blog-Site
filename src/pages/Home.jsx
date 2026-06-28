import { getCategories, getFeaturedPosts, getRecentPosts, getMostReadPosts, getMostCommentedPosts } from '../data/posts';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import RecentPostCard from '../components/RecentPostCard';
import DiscussedPostCard from '../components/DiscussedPostCard';

const Home = () => {
  const categories = getCategories();
  const featuredPosts = getFeaturedPosts();
  const recentPosts = getRecentPosts();
  const mostReadPosts = getMostReadPosts();
  const mostCommentedPosts = getMostCommentedPosts();

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-6 py-24 text-center">
        <p className="uppercase tracking-[0.3em] text-stone-500 text-sm mb-6">
          About self love & Relationships
        </p>

        <h2 className="text-5xl md:text-6xl font-serif font-bold leading-tight max-w-4xl mx-auto text-stone-900">
          Simple stories & ideas for modern living
        </h2>

        <p className="text-stone-600 mt-8 max-w-2xl mx-auto text-lg leading-relaxed">
          Discover articles about self-love, relationships, wellness, and mindful living. 
          Your daily dose of inspiration for a better life.
        </p>
      </section>

      {/* Categories Section */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-stone-900">Categories</h3>
          <Link 
            to="/categories" 
            className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium hover:bg-stone-200 transition"
          >
            View All
          </Link>
        </div>
        <div className="flex flex-wrap gap-3">
          {categories.map((category, index) => (
            <Link
              key={index}
              to={`/category/${encodeURIComponent(category.name)}`}
              className="px-5 py-2.5 bg-white border border-stone-200 rounded-full text-stone-700 hover:border-stone-900 hover:text-stone-900 transition font-medium text-sm"
            >
              {category.name} <span className="text-stone-400">({category.count})</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Posts */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-stone-900">Featured Posts</h3>
          <span className="text-sm text-stone-500">{featuredPosts.length} posts</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Recent Posts */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-stone-900">Recent Posts</h3>
          <Link 
            to="/blog" 
            className="px-4 py-2 bg-stone-100 text-stone-700 rounded-full text-sm font-medium hover:bg-stone-200 transition"
          >
            View All
          </Link>
        </div>
        <div className="grid md:grid-cols-2 gap-4">
          {recentPosts.slice(0, 4).map((post) => (
            <RecentPostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Most Read Posts */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-stone-900">Most Read</h3>
          <span className="text-sm text-stone-500">{mostReadPosts.length} posts</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mostReadPosts.slice(0, 3).map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Most Commented Posts */}
      <section className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex justify-between items-center mb-8">
          <h3 className="text-2xl font-serif font-bold text-stone-900">Most Discussed</h3>
          <span className="text-sm text-stone-500">{mostCommentedPosts.length} posts</span>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {mostCommentedPosts.slice(0, 4).map((post) => (
            <DiscussedPostCard key={post.id} post={post} />
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="bg-stone-900 py-24">
        <div className="max-w-3xl mx-auto text-center px-6">
          <h2 className="text-4xl md:text-5xl font-serif font-bold mb-4 text-white">
            Never miss a post
          </h2>

          <p className="text-stone-300 mb-8 text-lg">
            Subscribe to receive the latest articles directly in your inbox.
          </p>

          <div className="flex flex-col md:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 bg-white/10 border border-stone-700 rounded-full px-6 py-4 text-white placeholder-stone-400 focus:outline-none focus:border-stone-500"
            />

            <button className="bg-white text-stone-900 px-8 py-4 rounded-full font-medium hover:bg-stone-100 transition">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
