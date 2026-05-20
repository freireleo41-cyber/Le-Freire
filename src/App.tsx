/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { TopBar } from './components/layout/TopBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Brands } from './pages/Brands';
import { Atuation } from './pages/Atuation';
import { Social } from './pages/Social';
import { Studies } from './pages/Studies';
import { Contact } from './pages/Contact';

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

export default function App() {
  return (
    <div className="flex flex-col min-h-screen selection:bg-brand-obsidian selection:text-white">
      <ScrollToTop />
      <TopBar />
      <Header />

      <main className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre" element={<About />} />
          <Route path="/marcas" element={<Brands />} />
          <Route path="/projetos-atuacao" element={<Atuation />} />
          <Route path="/projetos-sociais" element={<Social />} />
          <Route path="/estudos-e-pensamento" element={<Studies />} />
          <Route path="/contato" element={<Contact />} />
        </Routes>
      </main>

      <Footer />
    </div>
  );
}
