import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { courses, categories } from '../data/mockData';
import CourseCard from '../components/CourseCard';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import './CourseListing.css';

export default function CourseListing() {
  const [searchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('q') || '');
  const [category, setCategory] = useState('All Categories');
  const [level, setLevel] = useState('All Levels');
  const [type, setType] = useState('All Types');
  const [sortBy, setSortBy] = useState('Most Popular');
  const [page, setPage] = useState(1);
  const perPage = 6;

  useEffect(() => {
    const q = searchParams.get('q');
    if (q) setSearch(q);
  }, [searchParams]);

  let filtered = courses.filter(c => {
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.instructor.toLowerCase().includes(search.toLowerCase()) ||
      c.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
    const matchCat = category === 'All Categories' || c.category === category;
    const matchLevel = level === 'All Levels' || c.level === level;
    const matchType = type === 'All Types' || c.type === type;
    return matchSearch && matchCat && matchLevel && matchType;
  });

  if (sortBy === 'Most Popular') filtered = [...filtered].sort((a, b) => b.enrolled - a.enrolled);
  else if (sortBy === 'Highest Rated') filtered = [...filtered].sort((a, b) => b.rating - a.rating);
  else if (sortBy === 'Price: Low to High') filtered = [...filtered].sort((a, b) => a.price - b.price);
  else if (sortBy === 'Price: High to Low') filtered = [...filtered].sort((a, b) => b.price - a.price);
  else if (sortBy === 'Newest') filtered = [...filtered].reverse();

  const totalPages = Math.ceil(filtered.length / perPage);
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const clearFilters = () => {
    setSearch('');
    setCategory('All Categories');
    setLevel('All Levels');
    setType('All Types');
    setSortBy('Most Popular');
    setPage(1);
  };

  return (
    <div className="page-layout">
      <Sidebar />
      <main className="main-content">
        <Topbar title="Browse Courses" />
        <div className="courses-layout">

          {/* Filter Sidebar */}
          <aside className="filter-panel">
            <div className="filter-header">
              <h3>Filters</h3>
              <button className="clear-filters" onClick={clearFilters}>Clear All</button>
            </div>

            <div className="filter-section">
              <label className="filter-label">Search</label>
              <div className="filter-search">
                <span>🔍</span>
                <input
                  type="text"
                  placeholder="Search courses..."
                  value={search}
                  onChange={e => { setSearch(e.target.value); setPage(1); }}
                />
              </div>
            </div>

            <div className="filter-section">
              <label className="filter-label">Category</label>
              <select className="filter-select" value={category} onChange={e => { setCategory(e.target.value); setPage(1); }}>
                {categories.map(c => <option key={c.id}>{c.name}</option>)}
              </select>
            </div>

            <div className="filter-section">
              <label className="filter-label">Level</label>
              {['All Levels', 'Beginner', 'Intermediate', 'Advanced'].map(l => (
                <label key={l} className="filter-checkbox">
                  <input type="radio" name="level" checked={level === l} onChange={() => { setLevel(l); setPage(1); }} />
                  <span>{l}</span>
                  <span className="filter-count">({courses.filter(c => l === 'All Levels' || c.level === l).length})</span>
                </label>
              ))}
            </div>

            <div className="filter-section">
              <label className="filter-label">Type</label>
              {['All Types', 'Free', 'Paid'].map(t => (
                <label key={t} className="filter-checkbox">
                  <input type="radio" name="type" checked={type === t} onChange={() => { setType(t); setPage(1); }} />
                  <span>{t}</span>
                </label>
              ))}
            </div>

            <button className="btn btn-primary w-full" style={{ marginTop: '8px' }}>Apply Filters</button>
            <button className="btn btn-outline w-full" style={{ marginTop: '10px' }} onClick={clearFilters}>↺ Reset</button>
          </aside>

          {/* Main Area */}
          <div className="courses-main">
            {/* Top Bar */}
            <div className="courses-topbar">
              <span className="results-count">
                Showing <strong>{(page - 1) * perPage + 1}–{Math.min(page * perPage, filtered.length)}</strong> of <strong>{filtered.length}</strong> results
              </span>
              <div className="sort-row">
                <label style={{ fontSize: '13px', color: '#636E72' }}>Sort by:</label>
                <select className="sort-select" value={sortBy} onChange={e => setSortBy(e.target.value)}>
                  {['Most Popular', 'Highest Rated', 'Price: Low to High', 'Price: High to Low', 'Newest'].map(s => (
                    <option key={s}>{s}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Course Grid */}
            {paginated.length === 0 ? (
              <div className="empty-state">
                <div style={{ fontSize: '64px', marginBottom: '16px' }}>🔍</div>
                <h3>No courses found</h3>
                <p>Try adjusting your search or filters</p>
                <button className="btn btn-primary" style={{ marginTop: '16px' }} onClick={clearFilters}>Clear Filters</button>
              </div>
            ) : (
              <div className="courses-grid">
                {paginated.map(course => (
                  <CourseCard key={course.id} course={course} />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="pagination">
                <button className="page-btn" onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}>‹</button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                  <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                ))}
                <button className="page-btn" onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}>›</button>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
