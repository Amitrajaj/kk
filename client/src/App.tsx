import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Welcome from "@/pages/Welcome";
import Gallery from "@/pages/Gallery";
import Jokes from "@/pages/Jokes";
import Countdown from "@/pages/Countdown";
import Game from "@/pages/Game";
import Sweetheart from "@/pages/Sweetheart";
import RomanticGame from "@/pages/RomanticGame";
import Wishes from "@/pages/Wishes";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Welcome} />
      <Route path="/gallery" component={Gallery} />
      <Route path="/jokes" component={Jokes} />
      <Route path="/countdown" component={Countdown} />
      <Route path="/game" component={Game} />
      <Route path="/sweetheart" component={Sweetheart} />
      <Route path="/romantic" component={RomanticGame} />
      <Route path="/wishes" component={Wishes} />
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
