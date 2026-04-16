import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AuthProvider, useAuth } from "@/context/auth";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import SignUp from "@/pages/signup";
import Login from "@/pages/login";
import Onboarding from "@/pages/onboarding";
import Dashboard from "@/pages/dashboard";
import LearningHub from "@/pages/learning-hub";
import ModulePage from "@/pages/module-page";
import ModuleQuiz from "@/pages/module-quiz";
import Simulator from "@/pages/simulator";
import Badges from "@/pages/badges";
import FindATM from "@/pages/find-atm";
import Advice from "@/pages/advice";
import Testimonials from "@/pages/testimonials";
import Profile from "@/pages/profile";

const queryClient = new QueryClient();

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user } = useAuth();
  if (!user) return <Redirect to="/login" />;
  if (!user.onboarded) return <Redirect to="/onboarding" />;
  return <Component />;
}

function Router() {
  const { user } = useAuth();

  return (
    <Switch>
      <Route path="/" component={() => user ? <Redirect to="/dashboard" /> : <Home />} />
      <Route path="/signup" component={SignUp} />
      <Route path="/login" component={Login} />
      <Route path="/testimonials" component={Testimonials} />
      <Route path="/onboarding" component={() => user ? <Onboarding /> : <Redirect to="/login" />} />
      <Route path="/dashboard" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/learning-hub" component={() => <ProtectedRoute component={LearningHub} />} />
      <Route path="/lesson/:lessonId/module/:moduleId/quiz" component={ModuleQuiz} />
      <Route path="/lesson/:lessonId/module/:moduleId" component={ModulePage} />
      <Route path="/simulator" component={() => <ProtectedRoute component={Simulator} />} />
      <Route path="/badges" component={() => <ProtectedRoute component={Badges} />} />
      <Route path="/find-atm" component={() => <ProtectedRoute component={FindATM} />} />
      <Route path="/advice" component={() => <ProtectedRoute component={Advice} />} />
      <Route path="/profile" component={() => <ProtectedRoute component={Profile} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <AuthProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
        </AuthProvider>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
