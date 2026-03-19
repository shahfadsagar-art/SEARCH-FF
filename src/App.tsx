/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Search } from './pages/Search';
import { Submit } from './pages/Submit';
import { Profile } from './pages/Profile';
import { Teams } from './pages/Teams';

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="search" element={<Search />} />
          <Route path="submit" element={<Submit />} />
          <Route path="player/:id" element={<Profile />} />
          <Route path="teams" element={<Teams />} />
        </Route>
      </Routes>
    </Router>
  );
}
