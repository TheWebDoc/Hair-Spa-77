import SeoHubBlog from "@/pages/blog-seo-hub";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Home from "@/pages/home";
import About from "@/pages/about";
import Services from "@/pages/services";
import Booking from "@/pages/booking";
import Contact from "@/pages/contact";
import FAQ from "@/pages/faq";
import Blog from "@/pages/blog";
import BlogIndex from "@/pages/blog-index";
import ColourBlog from "@/pages/blog-colour";
import KeratinBlog from "@/pages/blog-keratin";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
      refetchOnWindowFocus: false,
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/about" component={About} />
      <Route path="/services" component={Services} />
      <Route path="/booking" component={Booking} />
      <Route path="/contact" component={Contact} />
      <Route path="/faq" component={FAQ} />
      <Route path="/blog/keratin-hair-treatment-toronto" component={KeratinBlog} />
      <Route path="/blog/hair-colour-treatment-toronto" component={ColourBlog} />
      <Route path="/blog/botox-hair-treatment-toronto" component={Blog} />
      <Route path="/blog" component={BlogIndex} />
      <Route path="/blog/:slug" component={SeoHubBlog} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
