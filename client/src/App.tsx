import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Work from "@/pages/Work";
import Blog from "@/pages/Blog";
import Contact from "@/pages/Contact";
import ComputerCentre from "@/pages/ComputerCentre";
import Gallery from "@/pages/Gallery";
import Archives from "@/pages/Archives";
import Donate from "@/pages/Donate";
import Newsletters from "@/pages/Newsletters";
import Campaigns from "@/pages/Campaigns";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/work" component={Work} />
        <Route path="/computer-centre" component={ComputerCentre} />
        <Route path="/gallery" component={Gallery} />
        <Route path="/blog" component={Blog} />
        <Route path="/campaigns" component={Campaigns} />
        <Route path="/archives" component={Archives} />
        <Route path="/newsletters" component={Newsletters} />
        <Route path="/donate" component={Donate} />
        <Route path="/contact" component={Contact} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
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
