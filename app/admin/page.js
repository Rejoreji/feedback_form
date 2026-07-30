'use client';

import React, { useEffect, useState } from 'react';

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check saved session on initial load
  useEffect(() => {
    const authStatus = localStorage.getItem('admin_authenticated');
    if (authStatus === 'true') {
      setIsAuthenticated(true);
    }
  }, []);

  // Connects to /api/login endpoint
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError('');

    try {
      const res = await fetch('/api/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        localStorage.setItem('admin_authenticated', 'true');
        setIsAuthenticated(true);
      } else {
        setLoginError(data.error || 'Authentication failed');
      }
    } catch (err) {
      setLoginError('Server error. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('admin_authenticated');
    setIsAuthenticated(false);
  };

  const fetchFeedback = async () => {
    try {
      const res = await fetch('/api/feedback');
      const json = await res.json();
      if (json.success) {
        setFeedbacks(json.data);
      }
    } catch (err) {
      console.error('Failed to fetch feedback:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthenticated) {
      fetchFeedback();
      const interval = setInterval(fetchFeedback, 30000);
      return () => clearInterval(interval);
    }
  }, [isAuthenticated]);

  // LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-white text-black font-poppins font-light flex items-center justify-center p-6">
        <div className="w-full max-w-sm border border-black p-8 space-y-6">
          <div className="border-b border-black pb-4">
            <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-400 font-normal block">
              Restricted Access
            </span>
            <h1 className="text-2xl font-light tracking-tight uppercase mt-1">
              Admin Login
            </h1>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {loginError && (
              <p className="text-[11px] text-red-600 uppercase tracking-widest font-normal">
                {loginError}
              </p>
            )}

            <div className="space-y-1">
              <label className="block text-[10px] uppercase tracking-[0.25em] font-medium">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full border border-black p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-black rounded-none font-poppins"
                placeholder="Enter username"
                required
              />
            </div>

            <div className="space-y-1">
              <label className="block text-[10px] uppercase tracking-[0.25em] font-medium">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full border border-black p-3 text-xs font-light focus:outline-none focus:ring-1 focus:ring-black rounded-none font-poppins"
                placeholder="Enter password"
                required
              />
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-black text-white font-normal uppercase text-xs tracking-[0.25em] py-3.5 border border-black hover:bg-neutral-800 transition-all duration-200 mt-2 disabled:opacity-50 font-poppins"
            >
              {isLoggingIn ? 'Authenticating...' : 'Authenticate'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  const totalReviews = feedbacks.length;
  const avgRating = totalReviews
    ? (feedbacks.reduce((sum, item) => sum + item.rating, 0) / totalReviews).toFixed(1)
    : '0.0';

  const lowRatings = feedbacks.filter((f) => f.rating <= 2);

  // DASHBOARD VIEW
  return (
    <div className="min-h-screen bg-white text-black font-poppins font-light p-8 sm:p-14 tracking-wide max-w-350 mx-auto">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-end border-b border-black pb-6 mb-12">
        <div>
          <span className="text-[10px] uppercase tracking-[0.3em] text-neutral-500 font-normal block">
            Operational Overview
          </span>
          <h1 className="text-3xl sm:text-4xl font-extralight tracking-tight uppercase mt-1">
            Guest Feedback
          </h1>
        </div>
        <div className="flex items-center gap-4 mt-4 sm:mt-0">
          <button
            onClick={fetchFeedback}
            className="text-[11px] uppercase tracking-[0.2em] font-normal border border-black px-4 py-2 hover:bg-black hover:text-white transition-all duration-200 font-poppins"
          >
            Refresh
          </button>
          <button
            onClick={handleLogout}
            className="text-[11px] uppercase tracking-[0.2em] font-normal bg-black text-white px-4 py-2 hover:bg-neutral-800 transition-all duration-200 font-poppins"
          >
            Logout
          </button>
        </div>
      </header>

      {/* Metrics Grid */}
      <section className="grid grid-cols-1 md:grid-cols-3 border-t border-b border-black mb-16 divide-y md:divide-y-0 md:divide-x divide-black">
        <div className="p-8 flex flex-col justify-between h-40">
          <span className="text-[11px] uppercase tracking-[0.2em] font-light text-neutral-500">
            Total Submissions
          </span>
          <div className="text-5xl font-extralight tracking-tighter">
            {totalReviews.toString().padStart(2, '0')}
          </div>
        </div>

        <div className="p-8 flex flex-col justify-between h-40">
          <span className="text-[11px] uppercase tracking-[0.2em] font-light text-neutral-500">
            Average Score
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl font-extralight tracking-tighter">{avgRating}</span>
            <span className="text-xs font-normal text-neutral-400">/ 5.0</span>
          </div>
        </div>

        <div className="p-8 flex flex-col justify-between h-40">
          <span className="text-[11px] uppercase tracking-[0.2em] font-light text-neutral-500">
            Attention Required (≤ 2★)
          </span>
          <div className="flex items-center justify-between">
            <span className="text-5xl font-extralight tracking-tighter">
              {lowRatings.length.toString().padStart(2, '0')}
            </span>
            {lowRatings.length > 0 && (
              <span className="text-[10px] uppercase font-normal tracking-widest bg-black text-white px-2.5 py-1">
                Action Needed
              </span>
            )}
          </div>
        </div>
      </section>

      {/* Main Feedback Stream */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xs uppercase tracking-[0.25em] font-medium text-neutral-900">
            Live Stream ({totalReviews})
          </h2>
        </div>

        {loading ? (
          <div className="py-20 text-center text-xs tracking-widest uppercase font-light text-neutral-400">
            Loading Records...
          </div>
        ) : feedbacks.length === 0 ? (
          <div className="py-20 text-center text-xs tracking-widest uppercase font-light text-neutral-400">
            No feedback entries recorded yet.
          </div>
        ) : (
          <div className="space-y-0 border-t border-black">
            {feedbacks.map((item) => {
              const isLowRating = item.rating <= 2;

              return (
                <div
                  key={item._id}
                  className={`border-b border-black/20 py-6 sm:py-8 px-2 transition-colors duration-150 ${
                    isLowRating ? 'bg-neutral-50' : 'bg-white hover:bg-neutral-50/50'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div className="w-full sm:w-1/4 space-y-2">
                      <div className="flex items-center gap-3">
                        <span
                          className={`text-sm font-light tracking-tight px-3 py-0.5 ${
                            isLowRating ? 'bg-black text-white font-normal' : 'border border-black text-black'
                          }`}
                        >
                          {item.rating}.0 Rating
                        </span>
                      </div>
                      
                      <div className="text-[11px] font-normal text-neutral-500 tracking-wider space-x-2 pt-1">
                        <span>TABLE #{item.tableNumber}</span>
                        <span>•</span>
                        <span>BILL #{item.billNumber}</span>
                      </div>

                      <div className="text-[10px] font-normal text-neutral-400 tracking-widest uppercase">
                        {new Date(item.createdAt).toLocaleString('en-IN', {
                          month: 'short',
                          day: 'numeric',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </div>
                    </div>

                    <div className="w-full sm:w-2/4 space-y-3">
                      {item.selectedTags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5">
                          {item.selectedTags.map((tag) => (
                            <span
                              key={tag}
                              className="text-[10px] uppercase tracking-wider font-normal border border-neutral-300 text-neutral-700 px-2.5 py-0.5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {item.comments ? (
                        <p className="text-xs sm:text-sm font-light leading-relaxed text-black">
                          "{item.comments}"
                        </p>
                      ) : (
                        <p className="text-xs font-light italic text-neutral-400">
                          No written comment left.
                        </p>
                      )}
                    </div>

                    <div className="w-full sm:w-1/4 text-left sm:text-right">
                      {item.phone ? (
                        <div className="inline-block border-b border-black pb-0.5">
                          <span className="text-[11px] font-light tracking-widest text-black">
                            PH: {item.phone}
                          </span>
                        </div>
                      ) : (
                        <span className="text-[10px] font-normal text-neutral-400 uppercase tracking-widest">
                          Anonymous
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}