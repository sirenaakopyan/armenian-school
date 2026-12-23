import React, { useEffect } from 'react';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages';
import ExpansionPage from './pages/expansion';
import UpdatesPage from './pages/expansion/updates';
import UpdatesPreviewPage from './pages/expansion/updates2';
import FAQPage from './pages/expansion/faq';
import VolunteerPage from './pages/expansion/volunteer';
import SubmitQuestionPage from './pages/expansion/submit-question';
import CalendarPage from './pages/calendar';


// The expansion donation page has been retired; donations are now handled by
// the Armenian Heritage Center. Any in-app navigation to the old route is sent there.
export const DONATE_URL =
  'https://armenianheritagecenter.org/donate.html?frequency=monthly&amount=100';

function ExternalRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/expansion' element={<ExpansionPage />} />
        <Route path='/expansion/updates' element={<UpdatesPage />} />
        <Route path='/expansion/updates2' element={<UpdatesPreviewPage />} />
        <Route path='/expansion/faq' element={<FAQPage />} />
        <Route path='/expansion/volunteer' element={<VolunteerPage />} />
        <Route path='/expansion/donate' element={<ExternalRedirect to={DONATE_URL} />} />
        <Route path='/expansion/submit-question' element={<SubmitQuestionPage />} />
        <Route path='/calendar' element={<CalendarPage />} />
      </Routes>
    </Router>
  );
}

export default App;
