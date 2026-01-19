
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import LandingPage from './pages/Landing';
import ArticlePage from './pages/Articles';
import ConsultationPage from './pages/Consultation';
import SubscribePage from './pages/Subscribe';
import Header from './components/Header';
import Footer from './components/Footer';
import { UserState } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserState>({
    isSubscribed: false // Default state
  });

  const handleSubscriptionSuccess = () => {
    setUser({ isSubscribed: true });
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-[#050505] text-white">
        <Header isSubscribed={user.isSubscribed} onSubscribe={handleSubscriptionSuccess} />

        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<LandingPage isSubscribed={user.isSubscribed} />} />
            <Route
              path="/articles"
              element={
                user.isSubscribed ? <ArticlePage /> : <Navigate to="/subscribe" />
              }
            />
            <Route
              path="/consultation"
              element={
                user.isSubscribed ? <ConsultationPage /> : <Navigate to="/subscribe" />
              }
            />
            <Route
              path="/subscribe"
              element={<SubscribePage onSubscribe={handleSubscriptionSuccess} isSubscribed={user.isSubscribed} />}
            />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
};

export default App;
