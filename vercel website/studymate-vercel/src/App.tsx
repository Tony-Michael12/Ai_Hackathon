import { Route, Switch, Router as WouterRouter, Redirect } from 'wouter';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';

import { useMockStore } from '@/lib/store';
import { Layout } from '@/components/layout';

import { Login, Register, ForgotPassword } from '@/pages/auth';
import { Dashboard } from '@/pages/dashboard';
import { MaterialsList } from '@/pages/materials-list';
import { MaterialDetail } from '@/pages/material-detail';
import { Flashcards } from '@/pages/flashcards';
import { Exam } from '@/pages/exam';
import { RoadmapsList } from '@/pages/roadmaps';
import { RoadmapDetail } from '@/pages/roadmap-detail';
import NotFound from '@/pages/not-found';

const queryClient = new QueryClient();

// A simple protected route wrapper
const ProtectedRoute = ({ component: Component }: { component: any }) => {
  const { user } = useMockStore();
  
  if (!user) {
    return <Redirect to="/login" />;
  }
  
  return <Component />;
};

function Router() {
  const { user } = useMockStore();

  return (
    <Layout>
      <Switch>
        {/* Redirect root based on auth */}
        <Route path="/">
          {user ? <Redirect to="/dashboard" /> : <Redirect to="/login" />}
        </Route>

        {/* Auth Routes */}
        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/forgot-password" component={ForgotPassword} />

        {/* Protected Routes */}
        <Route path="/dashboard">
          <ProtectedRoute component={Dashboard} />
        </Route>
        
        <Route path="/materials">
          <ProtectedRoute component={MaterialsList} />
        </Route>
        
        <Route path="/materials/:id">
          {(params) => <ProtectedRoute component={() => <MaterialDetail id={params.id} />} />}
        </Route>
        
        <Route path="/materials/:id/flashcards">
          {(params) => <ProtectedRoute component={() => <Flashcards id={params.id} />} />}
        </Route>

        <Route path="/materials/:id/exam">
          {(params) => <ProtectedRoute component={() => <Exam id={params.id} />} />}
        </Route>
        
        <Route path="/roadmaps">
          <ProtectedRoute component={RoadmapsList} />
        </Route>
        
        <Route path="/roadmaps/:id">
          {(params) => <ProtectedRoute component={() => <RoadmapDetail id={params.id} />} />}
        </Route>

        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL?.replace(/\/$/, '') || ''}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
