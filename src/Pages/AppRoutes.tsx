import HomePage from '../Pages/HomePage';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import FindTalentPage from '../Pages/FindTalentPage';
import FindJobsPage from '../Pages/FindJobsPage';
import TalentProfilePage from '../Pages/TalentProfilePage';
import PostJobPage from '../Pages/PostJobPage';
import JobDescPage from '../Pages/JobDescPage';
import ApplyJobPage from '../Pages/ApplyJobPage';
import CompanyPage from '../Pages/CompanyPage';
import PostedJobPage from '../Pages/PostedJobPage';
import JobHistoryPage from '../Pages/JobHistoryPage';
import SignUpPage from '../Pages/SignUpPage';
import ProfilePage from '../Pages/ProfilePage';
import UnauthorizedPage from '../Pages/UnauthorizedPage';
import Header from '../Components/Header/Header';
import Footer from '../Components/Footer/Footer';
import { Divider } from '@mantine/core';
import ProtectedRoute from '../Services/ProtectedRoute';
import PublicRoute from '../Services/PublicRoute';

const AppRoutes = () => {
    return (
      <BrowserRouter
        future={{
          v7_startTransition: true,
          v7_relativeSplatPath: true,
        }}
      >
        <div className='relative'>
          <Header />
          <Divider size="xs" mx="md" />
          <Routes>
            <Route path='/' element={<HomePage />} />
            <Route path='/find-jobs' element={<FindJobsPage />} />
            <Route path='/jobs/:id' element={<JobDescPage />} />
            <Route path='/apply-job/:id' element={<ProtectedRoute allowedRoles={["APPLICANT"]}><ApplyJobPage /></ProtectedRoute>} />
            <Route path='/find-talent' element={<ProtectedRoute><FindTalentPage /></ProtectedRoute>} />
            <Route path='/company/:name' element={<CompanyPage />} />
            <Route path='/job-history' element={<ProtectedRoute allowedRoles={["APPLICANT"]}><JobHistoryPage /></ProtectedRoute>} />
            <Route path='/talent-profile/:id' element={<ProtectedRoute><TalentProfilePage /></ProtectedRoute>} />
            <Route path='/posted-job/:id' element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><PostedJobPage /></ProtectedRoute>} />
            <Route path='/post-job/:id' element={<ProtectedRoute allowedRoles={["EMPLOYER"]}><PostJobPage /></ProtectedRoute>} />
            <Route path='/signup' element={<PublicRoute><SignUpPage /></PublicRoute>} />
            <Route path='/login' element={<PublicRoute><SignUpPage /></PublicRoute>} />
            <Route path='/profile' element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path='/unauthorized' element={<UnauthorizedPage />} />
            <Route path='*' element={<HomePage />} />
          </Routes>
          <Footer />
        </div>
      </BrowserRouter>
    );
};

export default AppRoutes;
