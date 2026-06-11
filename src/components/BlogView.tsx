import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Calendar, User, Clock, ArrowLeft, ChevronRight, ShieldCheck } from 'lucide-react';
import { BlogItem } from '../types';
import { healthBlogs } from '../data/products';

export default function BlogView() {
  const [selectedBlog, setSelectedBlog] = useState<BlogItem | null>(null);
  const [activeCategory, setActiveCategory] = useState<string>('All');

  // Unique categories
  const categories = ['All', 'Safety', 'Wellness', 'Nutrition'];

  const filteredBlogs = activeCategory === 'All'
    ? healthBlogs
    : healthBlogs.filter(b => b.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8" id="blog-workspace">
      
      <AnimatePresence mode="wait">
        {!selectedBlog ? (
          <motion.div
            key="list-view"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            {/* Header */}
            <div className="text-center md:text-left mb-6">
              <h1 className="text-2xl font-bold font-sans text-slate-800 flex items-center gap-2 justify-center md:justify-start">
                <BookOpen className="text-blue-600 h-6 w-6" /> MediPicks Clinical Education Library
              </h1>
              <p className="text-slate-400 text-xs mt-1">Medical-grade guidelines, drug safety alerts, and nutrition tips from licensed researchers.</p>
            </div>

            {/* Category tabs */}
            <div className="flex gap-2 pb-2 overflow-x-auto border-b border-slate-100">
              {categories.map(cat => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-4 py-1.5 rounded-full hover:cursor-pointer text-xs font-semibold whitespace-nowrap transition ${
                    activeCategory === cat 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-slate-50 text-slate-500 hover:bg-slate-100 hover:text-slate-800'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Blog Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              {filteredBlogs.map(blog => (
                <div 
                  key={blog.id}
                  className="bg-white border border-slate-100 hover:border-slate-200 transition shadow-sm rounded-2xl overflow-hidden flex flex-col justify-between"
                >
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold bg-blue-50 text-blue-700 px-2.5 py-0.5 rounded font-mono tracking-wider uppercase">
                        {blog.category}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {blog.readTime}
                      </span>
                    </div>

                    <h3 
                      onClick={() => setSelectedBlog(blog)}
                      className="font-bold text-slate-800 text-sm hover:text-blue-600 hover:cursor-pointer transition line-clamp-2 leading-snug"
                    >
                      {blog.title}
                    </h3>
                    
                    <p className="text-xs text-slate-500 line-clamp-3 leading-relaxed">
                      {blog.summary}
                    </p>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-slate-50 flex items-center justify-between bg-slate-50/50">
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-500 font-semibold">
                      <User className="h-3 w-3 text-slate-300" />
                      <span>{blog.author.split(',')[0]}</span>
                    </div>

                    <button
                      onClick={() => setSelectedBlog(blog)}
                      className="text-xs font-bold text-blue-600 hover:text-blue-700 hover:cursor-pointer transition flex items-center gap-0.5"
                    >
                      Read Study <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        ) : (
          /* SINGLE BLOG POST CONTAINER EXCEEDING ADA ACCESS CONTRAST AND HIGH READABILITY */
          <motion.article
            key="article-view"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 15 }}
            className="max-w-3xl mx-auto bg-white border border-slate-100 shadow-sm rounded-3xl p-6 md:p-8 space-y-6"
          >
            {/* Back button */}
            <button
              onClick={() => setSelectedBlog(null)}
              className="hover:cursor-pointer text-xs font-bold text-slate-500 hover:text-blue-600 flex items-center gap-1 transition"
            >
              <ArrowLeft className="h-4 w-4" /> Back to Library
            </button>

            {/* Title and metadata */}
            <div className="space-y-4 border-b border-slate-100 pb-4">
              <span className="inline-flex items-center gap-1 bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                {selectedBlog.category} Journal
              </span>
              <h1 className="text-2xl md:text-3xl font-black text-slate-900 leading-tight">
                {selectedBlog.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-medium">
                <span className="flex items-center gap-1"><User className="h-4 w-4" /> {selectedBlog.author}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {selectedBlog.date}</span>
                <span>•</span>
                <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {selectedBlog.readTime}</span>
              </div>
            </div>

            {/* Body text styled for elder reading accessibility */}
            <div className="text-slate-800 text-sm leading-relaxed space-y-4 font-sans select-none whitespace-pre-wrap">
              {selectedBlog.content}
            </div>

            {/* Review Trust Badge */}
            <div className="bg-emerald-50 border border-emerald-100/50 p-4 rounded-2xl flex items-start gap-3 mt-8">
              <ShieldCheck className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
              <div className="text-xs text-emerald-800 leading-relaxed font-semibold">
                This academic brief has been cataloged and peer-reviewed by the MediPicks Medical Board. It is intended for informative self-education profiles and does not substitute medical diagnosis instructions.
              </div>
            </div>

          </motion.article>
        )}
      </AnimatePresence>

    </div>
  );
}
