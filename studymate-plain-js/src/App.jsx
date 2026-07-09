import { Route, Switch, Router as WouterRouter, Redirect } from 'wouter';
import { useMockStore } from './lib/store.js';
import { Layout } from './components/layout.jsx';
import { Login, Register, ForgotPassword } from './pages/auth.jsx';
import { Dashboard } from './pages/dashboard.jsx';
import { MaterialsList } from './pages/materials-list.jsx';
import { MaterialDetail } from './pages/material-detail.jsx';
import { Flashcards } from './pages/flashcards.jsx';
import { Exam } from './pages/exam.jsx';
import { RoadmapsList } from './pages/roadmaps.jsx';
import { RoadmapDetail } from './pages/roadmap-detail.jsx';
import NotFound from './pages/not-found.jsx';

function ProtectedRoute({ component: Component }) {
  const { user } = useMockStore();
  if (!user) return <Redirect to="/login" />;
  return <Component />;
}

function Router() {
  const { user } = useMockStore();

  return (
    <Layout>
      <Switch>
        <Route path="/">
          {user ? <Redirect to="/dashboard" /> : <Redirect to="/login" />}
        </Route>

        <Route path="/login" component={Login} />
        <Route path="/register" component={Register} />
        <Route path="/forgot-password" component={ForgotPassword} />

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

export default function App() {
  return (
    <WouterRouter base="">
      <Router />
    </WouterRouter>
  );
}
