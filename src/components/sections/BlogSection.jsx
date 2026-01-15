// src/components/sections/BlogSection.jsx
import React from "react";
import { ArrowRight } from "lucide-react";
import { blogPosts } from "../../data/startupData";

const BlogSection = () => {
  return (
    <section id="blog" className="py-20 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl font-bold mb-4">
              Insights{" "}
              <span className="bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
                Startup
              </span>
            </h1>
            <p className="text-gray-400">
              Les dernières tendances et conseils pour entrepreneurs
            </p>
          </div>
          <button className="hidden md:flex items-center space-x-2 text-orange-400 hover:text-orange-300 transition-colors">
            <span>Voir tout le blog</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={index}
              className="bg-gray-800/30 backdrop-blur-sm rounded-2xl p-8 hover:bg-gray-800/50 border border-gray-700/50 hover:border-orange-500/30 transition-all duration-300 group"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center space-x-4 text-sm text-gray-400">
                  <span>{post.date}</span>
                  <span>•</span>
                  <span>{post.readTime} de lecture</span>
                </div>
                <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-1 rounded-full">
                  {post.category}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-4 group-hover:text-orange-400 transition-colors">
                {post.title}
              </h3>
              <p className="text-gray-400 mb-6 leading-relaxed">
                {post.excerpt}
              </p>
              <button className="text-orange-400 font-semibold hover:text-orange-300 transition-colors flex items-center space-x-2">
                <span>Lire l'article</span>
                <ArrowRight
                  size={16}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </button>
            </article>
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-8 py-3 rounded-full font-semibold hover:shadow-lg transition-all">
            Charger plus d'articles
          </button>
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
