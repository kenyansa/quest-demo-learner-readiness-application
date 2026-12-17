import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '@/layouts/app-layout';
import Activities from '@/pages/activities/activities';
import Dashboard from '@/pages/dashboard/dashboard';
import ErrorPage from '@/pages/error/error-page';
import NotFound from '@/pages/not-found/not-found';
import Profile from '@/pages/profile/profile';
import SkillDetail from '@/pages/skills/skill-detail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    errorElement: <ErrorPage />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'profile', element: <Profile /> },
      { path: 'skills/:skillId', element: <SkillDetail /> },
      { path: 'activities', element: <Activities /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
