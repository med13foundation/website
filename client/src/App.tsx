import { Switch, Route, Redirect } from "wouter";
import { LEGACY_RESEARCH_PATHS, MED13_BASICS_PATH, NATURAL_HISTORY_PATH, RESEARCH_UPDATES_PATH } from "@shared/route-metadata";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Home from "@/pages/Home";
import Admin from "@/pages/Admin";
import NewsletterView from "@/pages/NewsletterView";
import Unsubscribe from "@/pages/Unsubscribe";
import Gala from "@/pages/Gala";
import Champions from "@/pages/Champions";
import Symposium from "@/pages/Symposium";
import WhoWeAre from "@/pages/WhoWeAre";
import Science from "@/pages/Science";
import { Med13Basics, NaturalHistoryStudy } from "@/pages/ScienceDetails";
import Autoresearch from "@/pages/Autoresearch";
import NewsAndEvents from "@/pages/NewsAndEvents";
import Impact from "@/pages/Impact";
import GetInvolved from "@/pages/GetInvolved";
import ForFamilies from "@/pages/ForFamilies";
import WaysToGive from "@/pages/WaysToGive";
import Fundraise from "@/pages/Fundraise";
import HopeIsAPractice from "@/pages/HopeIsAPractice";
import DenverMiniMeetup from "@/pages/DenverMiniMeetup";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home}/>
      <Route path="/admin" component={Admin}/>
      <Route path="/newsletter/:id" component={NewsletterView}/>
      <Route path="/unsubscribe" component={Unsubscribe}/>
      <Route path="/gala" component={Gala}/>
      <Route path="/champions" component={Champions}/>
      <Route path="/symposium" component={Symposium}/>
      <Route path="/who-we-are" component={WhoWeAre}/>
      <Route path="/science" component={Science}/>
      <Route path={MED13_BASICS_PATH} component={Med13Basics}/>
      <Route path={NATURAL_HISTORY_PATH} component={NaturalHistoryStudy}/>
      <Route path={RESEARCH_UPDATES_PATH} component={Autoresearch}/>
      {LEGACY_RESEARCH_PATHS.map((path) => (
        <Route key={path} path={path}>
          <Redirect to={RESEARCH_UPDATES_PATH + window.location.search + window.location.hash} replace />
        </Route>
      ))}
      <Route path="/what-is-med13-syndrome"><Redirect to={MED13_BASICS_PATH} replace /></Route>
      <Route path="/news-and-events" component={NewsAndEvents}/>
      <Route path="/news-and-events/hope-is-a-practice" component={HopeIsAPractice}/>
      <Route path="/news-and-events/denver-mini-medopathies-meetup" component={DenverMiniMeetup}/>
      <Route path="/impact" component={Impact}/>
      <Route path="/roadmap"><Redirect to="/impact" /></Route>
      <Route path="/get-involved" component={GetInvolved}/>
      <Route path="/for-families" component={ForFamilies}/>
      <Route path="/ways-to-give" component={WaysToGive}/>
      <Route path="/fundraise" component={Fundraise}/>
      <Route path="/host-a-fundraiser"><Redirect to="/fundraise" /></Route>
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
