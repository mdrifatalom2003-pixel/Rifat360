import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Link } from "react-router-dom";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { posts } from "@/components/sections/Blog";

export default function BlogPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6 lg:px-10">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-[#00A3FF] transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>

          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-3">
              <span className="text-xs font-semibold uppercase tracking-[0.16em] text-[#00A3FF]">
                Blog
              </span>
              <span className="h-[2px] w-7 rounded-full bg-[#00A3FF]" />
            </div>
            <h1 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground mb-4">
              Insights &amp; <span className="italic text-[#00A3FF]">Resources</span>
            </h1>
            <p className="font-body text-base sm:text-lg text-muted-foreground leading-relaxed">
              Practical guides on AI automation, voice agents, systems thinking,
              and growth strategies for modern businesses.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post, index) => (
              <motion.article
                key={post.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: index * 0.08 }}
                className="bg-card rounded-[20px] overflow-hidden border border-[#E3EEF8] dark:border-white/[0.08] shadow-soft group"
              >
                <Link to={`/blog/${post.slug}`} className="block h-full">
                  <div className="h-44 bg-gradient-to-br from-[#00A3FF]/15 via-[#38BDF8]/10 to-transparent flex items-center justify-center border-b border-[#E3EEF8] dark:border-border">
                    <span className="text-5xl font-heading italic text-[#00A3FF]/35">
                      {post.category.charAt(0)}
                    </span>
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span className="text-xs font-medium text-[#00A3FF] bg-[#00A3FF]/10 px-3 py-1 rounded-full">
                        {post.category}
                      </span>
                      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5" />
                        {post.date}
                      </span>
                    </div>

                    <h2 className="text-xl font-heading font-semibold text-foreground mb-3 group-hover:text-[#00A3FF] transition-colors leading-snug">
                      {post.title}
                    </h2>

                    <p className="text-sm font-body text-muted-foreground mb-5 line-clamp-2 leading-relaxed">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center gap-2 text-sm font-medium text-[#00A3FF] group-hover:gap-3 transition-all">
                      Read Article
                      <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
