const About = () => {
  return (
    <div className="min-h-screen bg-stone-50">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <h1 className="text-5xl md:text-6xl font-serif font-bold text-stone-900 mb-8">
          About Amanda
        </h1>

        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm mb-12">
          <div className="prose prose-lg max-w-none">
            <p className="text-stone-700 leading-relaxed mb-6">
              Welcome to Amanda, a lifestyle blog dedicated to sharing stories about self-love, 
              relationships, wellness, and mindful living. Our mission is to inspire you to live 
              a more intentional and fulfilling life.
            </p>

            <p className="text-stone-700 leading-relaxed mb-6">
              Started in 2024, Amanda began as a personal project to document my journey of 
              self-discovery and growth. Over time, it has evolved into a community of like-minded 
              individuals who are passionate about personal development and living authentically.
            </p>

            <p className="text-stone-700 leading-relaxed mb-6">
              We believe that everyone deserves to feel loved, valued, and confident in their own 
              skin. Through our articles, we aim to provide practical advice, heartfelt stories, 
              and actionable tips that you can incorporate into your daily life.
            </p>

            <h2 className="text-2xl font-serif font-bold text-stone-900 mt-8 mb-4">
              What We Cover
            </h2>

            <ul className="text-stone-700 leading-relaxed space-y-2 mb-6">
              <li>• Self-love and personal growth</li>
              <li>• Building and maintaining healthy relationships</li>
              <li>• Wellness tips for physical and mental health</li>
              <li>• Lifestyle advice for mindful living</li>
              <li>• Productivity and goal-setting strategies</li>
            </ul>

            <p className="text-stone-700 leading-relaxed">
              Thank you for being part of our community. We hope our content inspires you to 
              embrace your journey and live your best life.
            </p>
          </div>
        </div>

        {/* Team Section */}
        <div className="bg-white rounded-2xl p-8 md:p-12 shadow-sm">
          <h2 className="text-3xl font-serif font-bold text-stone-900 mb-8">
            Meet the Team
          </h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-stone-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">👩</span>
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 mb-1">Amanda Johnson</h3>
                <p className="text-sm text-stone-500 mb-2">Founder & Editor</p>
                <p className="text-stone-600 text-sm">
                  Passionate about self-love and helping others live their best lives.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-stone-200 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-2xl">👨</span>
              </div>
              <div>
                <h3 className="font-semibold text-stone-900 mb-1">Michael Chen</h3>
                <p className="text-sm text-stone-500 mb-2">Content Writer</p>
                <p className="text-stone-600 text-sm">
                  Expert in relationships and wellness with a background in psychology.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
