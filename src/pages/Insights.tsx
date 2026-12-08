import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, ArrowLeft, Calendar, Clock, User } from 'lucide-react';
import PageHero from '../components/PageHero';
import Reveal from '../components/Reveal';
import { blogPosts, blogCategories } from '../data/blog';
import { BlogFeaturedImage } from '../components/IndustrialVisuals';

export default function Insights() {
  const { slug } = useParams();
  const [filter, setFilter] = useState('All');
  const post = slug ? blogPosts.find((p) => p.slug === slug) : null;

  if (slug && post) {
    return (
      <div>
        <article className="section-white pt-32 pb-16">
          <div className="container-max section-padding">
            <Link to="/insights" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-ops-blue dark:hover:text-[#60A5FA] transition-colors mb-6">
              <ArrowLeft size={16} /> Back to Insights
            </Link>
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-4 text-xs text-slate-500 dark:text-slate-400">
                <span className="font-semibold text-ops-blue dark:text-[#60A5FA]">{post.category}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Calendar size={12} /> {new Date(post.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                </span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={12} /> {post.readTime}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-slate-950 dark:text-white leading-tight text-balance">
                {post.title}
              </h1>
              <div className="mt-6 flex items-center gap-3 pb-8 border-b border-slate-200 dark:border-slate-700/80">
                <div className="w-11 h-11 rounded-full bg-ops-blue/10 dark:bg-ops-blue/20 flex items-center justify-center text-ops-blue dark:text-[#60A5FA] font-semibold text-sm">
                  LM
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">{post.author}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Founder & Manufacturing Systems Consultant</p>
                </div>
              </div>
              <div className="rounded-2xl overflow-hidden mb-8 mt-8 border border-slate-200 dark:border-slate-700">
                <BlogFeaturedImage category={post.category} />
              </div>
              <div className="prose prose-lg dark:prose-invert max-w-none">
                {post.content.split('\n\n').map((para, i) => (
                  <p key={i} className="text-base text-slate-700 dark:text-slate-200 leading-relaxed mb-6">{para}</p>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Related posts */}
        <section className="section-blueprint py-16">
          <div className="container-max section-padding relative z-10">
            <h2 className="text-2xl font-bold text-slate-950 dark:text-white mb-8">More Insights</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {blogPosts.filter((p) => p.slug !== slug).slice(0, 3).map((p, i) => (
                <Reveal key={p.id} delay={i * 60}>
                  <Link to={`/insights/${p.slug}`} className="group ops-card block overflow-hidden card-hover h-full">
                    <BlogFeaturedImage category={p.category} />
                    <div className="p-5">
                      <p className="text-xs font-semibold text-ops-blue dark:text-[#60A5FA] mb-2">{p.category}</p>
                      <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors">{p.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300 line-clamp-2">{p.excerpt}</p>
                    </div>
                  </Link>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </div>
    );
  }

  const filtered = filter === 'All' ? blogPosts : blogPosts.filter((p) => p.category === filter);
  const featured = blogPosts[0];

  return (
    <div>
      <PageHero
        badge="Insights"
        title={<>Thoughts on <span className="gradient-text">manufacturing transformation</span></>}
        subtitle="Insights on AI, manufacturing, maintenance, automation, and digital transformation — from people who understand the shop floor."
      />

      {/* Featured post */}
      <section className="section-white py-14">
        <div className="container-max section-padding">
          <Reveal>
            <Link to={`/insights/${featured.slug}`} className="group grid lg:grid-cols-2 gap-8 rounded-3xl overflow-hidden ops-card card-hover">
              <div className="aspect-video lg:aspect-auto lg:h-full overflow-hidden">
                <BlogFeaturedImage category={featured.category} />
              </div>
              <div className="p-8 lg:p-10 flex flex-col justify-center">
                <div className="flex items-center gap-2 text-xs mb-4">
                  <span className="font-semibold text-ops-blue dark:text-[#60A5FA]">Featured</span>
                  <span className="text-slate-400" aria-hidden="true">·</span>
                  <span className="text-slate-600 dark:text-slate-300">{featured.category}</span>
                </div>
                <h2 className="text-2xl lg:text-3xl font-bold text-slate-950 dark:text-white mb-4 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors">{featured.title}</h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">{featured.excerpt}</p>
                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
                  <span className="flex items-center gap-1.5"><User size={12} /> {featured.author}</span>
                  <span className="flex items-center gap-1.5"><Clock size={12} /> {featured.readTime}</span>
                </div>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Category filter + Blog grid */}
      <section className="section-canvas py-12 lg:py-20">
        <div className="container-max section-padding">
          <div className="flex flex-nowrap overflow-x-auto no-scrollbar md:flex-wrap gap-2 justify-start md:justify-center mb-10 sm:mb-12 py-0.5">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-200 whitespace-nowrap shrink-0 ${
                  filter === cat
                    ? 'bg-ops-blue text-white shadow-md shadow-ops-blue/25'
                    : 'bg-white dark:bg-[#101A2F] text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:border-ops-blue hover:text-ops-blue'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <Reveal key={p.id} delay={(i % 3) * 60}>
                <Link to={`/insights/${p.slug}`} className="group ops-card block overflow-hidden card-hover h-full flex flex-col">
                  <BlogFeaturedImage category={p.category} />
                  <div className="p-5 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs mb-3">
                      <span className="font-semibold text-ops-blue dark:text-[#60A5FA]">{p.category}</span>
                      <span className="text-slate-400" aria-hidden="true">·</span>
                      <span className="text-slate-500 dark:text-slate-400">{p.readTime}</span>
                    </div>
                    <h3 className="text-base font-semibold text-slate-950 dark:text-white mb-2 group-hover:text-ops-blue dark:group-hover:text-[#60A5FA] transition-colors leading-snug">{p.title}</h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3 mb-4 flex-1">{p.excerpt}</p>
                    <div className="flex items-center gap-1.5 text-sm font-semibold text-ops-blue dark:text-[#60A5FA] group-hover:gap-2.5 transition-all">
                      Read More <ArrowRight size={14} />
                    </div>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
