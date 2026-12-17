import { createBrowserRouter } from 'react-router-dom';
import AppLayout from '@/layouts/app-layout';
import Achievements from '@/pages/achievements/achievements';
import Activities from '@/pages/activities/activities';
import Dashboard from '@/pages/dashboard/dashboard';
import Journey from '@/pages/journey/journey';
import NotFound from '@/pages/not-found/not-found';
import Profile from '@/pages/profile/profile';
import SkillDetail from '@/pages/skills/skill-detail';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <AppLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: 'profile', element: <Profile /> },
      { path: 'skills/:skillId', element: <SkillDetail /> },
      { path: 'journey', element: <Journey /> },
      { path: 'activities', element: <Activities /> },
      { path: 'achievements', element: <Achievements /> },
    ],
  },
  { path: '*', element: <NotFound /> },
]);
