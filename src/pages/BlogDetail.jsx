import { useParams } from 'react-router-dom';
import { posts } from '../data/posts';

const BlogDetail = () => {
  const { id } = useParams();
  // const [liked, setLiked] = useState(false);
  const post = posts.find((p) => p.id === parseInt(id));

  if (!post) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-bold text-stone-900 mb-4">Post not found</h1>
          <p className="text-stone-600">The blog post you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <article className="max-w-4xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="mb-8">
          <span className="px-3 py-1 bg-white border border-stone-200 text-xs font-medium text-stone-700 rounded-full">
            {post.category}
          </span>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 leading-tight mb-8">
          {post.title}
        </h1>

        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-6 mb-8 text-sm text-stone-600">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
            </svg>
            <span>{post.readCount} views</span>
          </div>
        </div>

        {/* Engagement Bar */}
        <div className="flex items-center justify-between p-4 bg-white rounded-xl border border-stone-200 mb-8">
          <div className="flex items-center gap-6">
            <button
              // onClick={() => setLiked(!liked)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full transition ${
                // liked ? 'bg-rose-50 text-rose-600' : 'bg-stone-50 text-stone-600 hover:bg-stone-100'
                'bg-stone-50 text-stone-600 hover:bg-stone-100'
              }`}
            >
              <svg className="w-5 h-5" fill={/* liked ? 'currentColor' : 'none' */ 'none'} stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
              <span className="font-medium">{/* liked ? post.likeCount + 1 : */ post.likeCount}</span>
            </button>
            <div className="flex items-center gap-2 text-stone-600">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <span className="font-medium">{post.commentCount} comments</span>
            </div>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-stone-50 text-stone-600 rounded-full hover:bg-stone-100 transition">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span>Share</span>
          </button>
        </div>

        {/* Featured Image */}
        <div className="mb-12">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-96 object-cover rounded-2xl"
          />
        </div>

        {/* Content */}
        <div className="prose prose-lg max-w-none">
          <div className="text-stone-700 leading-relaxed space-y-6 whitespace-pre-line">
            {post.content}
          </div>
        </div>

        {/* Comments Section */}
        <div className="mt-16 pt-8 border-t border-stone-200">
          <h2 className="text-2xl font-serif font-bold text-stone-900 mb-8">
            Comments ({post.commentCount})
          </h2>

          {/* Comment Form */}
          <div className="bg-white rounded-xl p-6 mb-8 border border-stone-200">
            <h3 className="font-semibold text-stone-900 mb-4">Leave a comment</h3>
            <textarea
              placeholder="Write your comment here..."
              className="w-full px-4 py-3 border border-stone-200 rounded-lg focus:outline-none focus:border-stone-500 resize-none"
              rows={4}
            />
            <div className="flex justify-end mt-4">
              <button className="px-6 py-2 bg-stone-900 text-white rounded-lg font-medium hover:bg-stone-800 transition">
                Post Comment
              </button>
            </div>
          </div>

          {/* Sample Comments */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl p-6 border border-stone-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-stone-600">JD</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-stone-900">Jane Doe</h4>
                    <span className="text-xs text-stone-500">2 days ago</span>
                  </div>
                  <p className="text-stone-600 text-sm">
                    This article really resonated with me. I've been struggling with this exact issue and your insights have given me a new perspective. Thank you for sharing!
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-stone-500">
                    <button className="hover:text-stone-900 transition">Reply</button>
                    <button className="hover:text-stone-900 transition">Like</button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-6 border border-stone-200">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-stone-200 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-sm font-medium text-stone-600">MS</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-stone-900">Mike Smith</h4>
                    <span className="text-xs text-stone-500">5 days ago</span>
                  </div>
                  <p className="text-stone-600 text-sm">
                    Great read! I especially appreciated the practical tips at the end. Would love to see more content like this.
                  </p>
                  <div className="flex items-center gap-4 mt-3 text-xs text-stone-500">
                    <button className="hover:text-stone-900 transition">Reply</button>
                    <button className="hover:text-stone-900 transition">Like</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Back Button */}
        <div className="mt-12 pt-8 border-t border-stone-200">
          <button
            onClick={() => window.history.back()}
            className="text-stone-600 hover:text-stone-900 font-medium transition"
          >
            ← Back to posts
          </button>
        </div>
      </article>
    </div>
  );
};

export default BlogDetail;
