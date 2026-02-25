'use client';

import { useState, useEffect, useCallback } from 'react';
import { fetchStories } from '@/lib/api';
import {
    Search,
    ChevronLeft,
    ChevronRight,
    ExternalLink,
    TrendingUp,
    Clock,
    User,
    Zap,
    LayoutGrid,
    Bookmark,
    MessageSquare,
    ArrowUpDown,
    ArrowUp,
    ArrowDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SORT_OPTIONS = [
    { value: 'time', label: 'Time' },
    { value: 'score', label: 'Score' },
    { value: 'comments', label: 'Comments' },
];

export default function Home() {
    const [stories, setStories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [totalCount, setTotalCount] = useState(0);
    const [sortBy, setSortBy] = useState('time');
    const [sortOrder, setSortOrder] = useState('desc');
    const limit = 10;

    const loadStories = useCallback(async () => {
        setLoading(true);
        try {
            const data = await fetchStories(page, search, limit, sortBy, sortOrder);
            setStories(data.stories);
            setTotalCount(data.totalCount);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    }, [page, search, limit, sortBy, sortOrder]);

    useEffect(() => {
        const timer = setTimeout(() => {
            loadStories();
        }, 300);
        return () => clearTimeout(timer);
    }, [loadStories]);

    const totalPages = Math.ceil(totalCount / limit);

    const toggleOrder = () => setSortOrder(prev => (prev === 'desc' ? 'asc' : 'desc'));

    return (
        <div className="main-layout">
            <aside className="sidebar">
                <div className="logo">
                    <Zap fill="var(--primary)" size={32} />
                    <span>DevFeed</span>
                </div>

                <nav>
                    <ul className="nav-links">
                        <li>
                            <a className="nav-item active">
                                <LayoutGrid size={20} />
                                New Stories
                            </a>
                        </li>
                        <li>
                            <a className="nav-item">
                                <TrendingUp size={20} />
                                Top Ranking
                            </a>
                        </li>
                        <li>
                            <a className="nav-item">
                                <Bookmark size={20} />
                                Bookmarks
                            </a>
                        </li>
                    </ul>
                </nav>

                <div style={{ marginTop: 'auto', padding: '1.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '1rem' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Powered by</p>
                    <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>Hacker News API</p>
                </div>
            </aside>

            <main className="content-area">
                <header className="page-header">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                    >
                        <h1 className="page-title">Newest Stories</h1>
                        <p className="page-subtitle">The latest insights from the developer community worldwide.</p>
                    </motion.div>
                </header>

                <section className="controls-bar">
                    {/* Search */}
                    <div className="search-wrapper">
                        <Search className="search-icon" size={20} />
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search by title, author, or keyword..."
                            value={search}
                            onChange={(e) => {
                                setSearch(e.target.value);
                                setPage(1);
                            }}
                        />
                    </div>

                    {/* Sort Controls */}
                    <div className="sort-group">
                        <span className="sort-label">
                            <ArrowUpDown size={14} />
                            Sort
                        </span>
                        <div className="sort-options">
                            {SORT_OPTIONS.map(opt => (
                                <button
                                    key={opt.value}
                                    className={`sort-btn${sortBy === opt.value ? ' sort-btn--active' : ''}`}
                                    onClick={() => {
                                        setSortBy(opt.value);
                                        setPage(1);
                                    }}
                                >
                                    {opt.label}
                                </button>
                            ))}
                        </div>
                        <button
                            className="order-btn"
                            onClick={() => { toggleOrder(); setPage(1); }}
                            title={sortOrder === 'desc' ? 'Descending — click for Ascending' : 'Ascending — click for Descending'}
                        >
                            {sortOrder === 'desc'
                                ? <><ArrowDown size={14} /> Desc</>
                                : <><ArrowUp size={14} /> Asc</>
                            }
                        </button>
                    </div>
                </section>

                <section className="story-feed">
                    {loading ? (
                        Array.from({ length: 6 }).map((_, i) => (
                            <div key={i} className="skeleton-card" />
                        ))
                    ) : (
                        <AnimatePresence mode="popLayout">
                            {stories.map((story, index) => (
                                <motion.article
                                    key={story.id}
                                    layout
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.05 }}
                                    className="story-card"
                                >
                                    <div className="story-header">
                                        {story.url ? (
                                            <a href={story.url} target="_blank" rel="noopener noreferrer" className="story-main-link">
                                                {story.title}
                                            </a>
                                        ) : (
                                            <span className="story-main-link">{story.title}</span>
                                        )}

                                        <div className="score-badge">
                                            <TrendingUp size={14} />
                                            {story.score}
                                        </div>
                                    </div>

                                    <div className="story-footer">
                                        <div className="meta-item">
                                            <User size={14} />
                                            <span className="meta-author">{story.by}</span>
                                        </div>
                                        <div className="meta-item">
                                            <Clock size={14} />
                                            {new Date(story.time * 1000).toLocaleDateString()}
                                        </div>
                                        {story.descendants !== undefined && (
                                            <div className="meta-item">
                                                <MessageSquare size={14} />
                                                {story.descendants} comments
                                            </div>
                                        )}

                                        {story.url && (
                                            <a href={story.url} target="_blank" rel="noopener noreferrer" className="external-action">
                                                Read Story <ExternalLink size={16} />
                                            </a>
                                        ) || (
                                                <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: 'var(--text-muted)' }}>Self Post</span>
                                            )}
                                    </div>
                                </motion.article>
                            ))}
                        </AnimatePresence>
                    )}

                    {!loading && stories.length === 0 && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            style={{ textAlign: 'center', padding: '6rem 2rem' }}
                        >
                            <Search size={48} style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }} />
                            <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>No results found</h3>
                            <p style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters to find what you're looking for.</p>
                        </motion.div>
                    )}
                </section>

                {totalPages > 1 && (
                    <footer className="pagination-controls">
                        <button
                            className="p-btn"
                            disabled={page === 1}
                            onClick={() => {
                                setPage(p => Math.max(1, p - 1));
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                        >
                            <ChevronLeft size={20} /> Newer
                        </button>

                        <div className="p-info">
                            {page} <span style={{ color: 'var(--text-muted)', fontWeight: 400 }}>of</span> {totalPages}
                        </div>

                        <button
                            className="p-btn"
                            disabled={page >= totalPages}
                            onClick={() => {
                                setPage(p => Math.min(totalPages, p + 1));
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                        >
                            Older <ChevronRight size={20} />
                        </button>
                    </footer>
                )}
            </main>
        </div>
    );
}
