import { useQuery } from "@tanstack/react-query";
import type { BlogPost } from "@shared/schema";

export default function Blog() {
  const { data: posts, isLoading } = useQuery<BlogPost[]>({
    queryKey: ["/api/blog"],
  });

  if (isLoading) {
    return (
      <div className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto"></div>
            <p className="mt-4 text-neutral-900">Loading news updates...</p>
          </div>
        </div>
      </div>
    );
  }

  const featuredPost = posts?.find(post => post.featured);
  const regularPosts = posts?.filter(post => !post.featured) || [];

  return (
    <div className="py-20 bg-neutral-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-4xl font-inter font-bold text-neutral-900 mb-4">Latest News & Updates</h1>
          <p className="text-xl text-neutral-900 max-w-3xl mx-auto">
            Stay informed about our ongoing projects, impact stories, and upcoming initiatives.
          </p>
        </div>

        {featuredPost && (
          <div className="mb-16">
            <div className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
              {featuredPost.imageUrl && (
                <img
                  src={featuredPost.imageUrl}
                  alt={featuredPost.title}
                  className="w-full h-64 md:h-96 object-cover"
                />
              )}
              <div className="p-8">
                <div className="flex items-center mb-4">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">Featured</span>
                  <span className="text-neutral-900 text-sm ml-4">
                    {new Date(featuredPost.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <h2 className="text-3xl font-inter font-bold text-neutral-900 mb-4">{featuredPost.title}</h2>
                <p className="text-neutral-900 mb-6 text-lg">{featuredPost.excerpt}</p>
                <div className="prose max-w-none text-neutral-900">
                  {featuredPost.content.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {regularPosts.length > 0 && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {regularPosts.map((post) => (
              <div key={post.id} className="bg-white rounded-xl shadow-md overflow-hidden card-hover">
                {post.imageUrl && (
                  <img
                    src={post.imageUrl}
                    alt={post.title}
                    className="w-full h-48 object-cover"
                  />
                )}
                <div className="p-6">
                  <span className="text-neutral-900 text-sm">
                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                  <h3 className="text-xl font-inter font-semibold text-neutral-900 mt-2 mb-3">{post.title}</h3>
                  <p className="text-neutral-900 text-sm mb-4">{post.excerpt}</p>
                  <div className="prose prose-sm max-w-none text-neutral-900">
                    {post.content.split('\n').slice(0, 2).map((paragraph, index) => (
                      <p key={index} className="mb-2">{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {(!posts || posts.length === 0) && (
          <div className="text-center py-12">
            <i className="fas fa-newspaper text-4xl text-neutral-900 mb-4"></i>
            <h3 className="text-xl font-semibold text-neutral-900 mb-2">No News Updates Available</h3>
            <p className="text-neutral-900">Check back soon for the latest updates on our work and impact.</p>
          </div>
        )}
      </div>
    </div>
  );
}
