import { useEffect } from "react";
import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { LoadingProvider } from "@/hooks/use-loading";
import Home from "@/pages/home";
import Pricing from "@/pages/pricing";
import Solutions from "@/pages/solutions";
import Resources from "@/pages/resources";
import Industries from "@/pages/industries";
import Partners from "@/pages/partners";
import About from "@/pages/about";
import Demo from "@/pages/demo";
import IndustryBenchmarks from "@/pages/industry-benchmarks";
import Discover from "@/pages/discover";
import ImplementationJourney from "@/pages/implementation-journey";
import WorkforceInsights from "@/pages/workforce-insights";
import PerformanceIntelligence from "@/pages/performance-intelligence";
import Product from "@/pages/product";
import SolutionsHR from "@/pages/solutions-hr";
import SolutionsExecutives from "@/pages/solutions-executives";
import SolutionsManagers from "@/pages/solutions-managers";
import Collateral from "@/pages/collateral";
import CollateralSalesDeck from "@/pages/collateral-sales-deck";
import CollateralPitchDeck from "@/pages/collateral-pitch-deck";
import CollateralCapabilityStatement from "@/pages/collateral-capability-statement";
import PartnersForvisMazars from "@/pages/partners-forvismazars";
import PartnersForvisMazarsCopy from "@/pages/partners-forvismazars-copy";
import PartnersHowden from "@/pages/partners-howden";
import PartnersGPHR from "@/pages/partners-gphr";
import CaseStudies from "@/pages/case-studies";
import CaseStudyPSHAssessment from "@/pages/case-study-psh-assessment";
import EventForvisMazarsRoundtable1 from "@/pages/event-forvismazars-roundtable1";
import Eli from "@/pages/eli";
import EliTeams from "@/pages/eli-teams";
import EliPerform from "@/pages/eli-perform";
import EliTeamsPerform from "@/pages/eli-teams-perform";
import OfferPshAccounting from "@/pages/offer-psh-accounting";
import Director from "@/pages/director";
import ToolsManagerSignalToolkit from "@/pages/tools-manager-signal-toolkit";
import GuardianHawthornAFLW from "@/pages/guardian-hawthorn-aflw";
import IndustryLegal from "@/pages/industry-legal";
import IndustryEngineering from "@/pages/industry-engineering";
import IndustryHealth from "@/pages/industry-health";
import IndustryConstruction from "@/pages/industry-construction";
import IndustryAccounting from "@/pages/industry-accounting";
import IndustryLanding from "@/pages/industry";
import ROI from "@/pages/roi";
import PartnersNabHPP from "@/pages/partners-nab-hpp";
import PartnersNabHPPPerformer from "@/pages/partners-nab-hpp-performer";
import PartnersNabHPPCoach from "@/pages/partners-nab-hpp-coach";
import PartnersNabHPPEvents from "@/pages/partners-nab-hpp-events";
import NotFound from "@/pages/not-found";

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

function Router() {
  return (
    <>
      <ScrollToTop />
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/pricing" component={Pricing} />
        <Route path="/solutions" component={Solutions} />
        <Route path="/resources" component={Resources} />
        <Route path="/industries" component={Industries} />
        <Route path="/partners" component={Partners} />
        <Route path="/about" component={About} />
        <Route path="/demo" component={Demo} />
        <Route path="/industry-benchmarks" component={IndustryBenchmarks} />
        <Route path="/discover" component={Discover} />
        <Route
          path="/implementation-journey"
          component={ImplementationJourney}
        />
        <Route path="/workforce-insights" component={WorkforceInsights} />
        <Route
          path="/performance-intelligence"
          component={PerformanceIntelligence}
        />
        <Route path="/product" component={Product} />
        <Route path="/solutions/hr" component={SolutionsHR} />
        <Route path="/solutions/executives" component={SolutionsExecutives} />
        <Route path="/solutions/managers" component={SolutionsManagers} />
        <Route path="/collateral" component={Collateral} />
        <Route path="/collateral/sales-deck" component={CollateralSalesDeck} />
        <Route path="/collateral/pitch-deck" component={CollateralPitchDeck} />
        <Route path="/collateral/capability-statement" component={CollateralCapabilityStatement} />
        <Route path="/partners/forvismazars" component={PartnersForvisMazars} />
        <Route path="/partners/forvismazars-copy" component={PartnersForvisMazarsCopy} />
        <Route path="/partners/howden" component={PartnersHowden} />
        <Route path="/partners/GPHR" component={PartnersGPHR} />
        <Route path="/partners/gphr" component={PartnersGPHR} />
        <Route path="/case-studies" component={CaseStudies} />
        <Route path="/case-studies/pshassessment1" component={CaseStudyPSHAssessment} />
        <Route path="/events/forvismazars-roundtable1" component={EventForvisMazarsRoundtable1} />
        <Route path="/eli/teams/perform" component={EliTeamsPerform} />
        <Route path="/eli/teams" component={EliTeams} />
        <Route path="/eli/perform" component={EliPerform} />
        <Route path="/eli" component={Eli} />
        <Route path="/offer/PSHaccounting" component={OfferPshAccounting} />
        <Route path="/offer/PSHaccounting/" component={OfferPshAccounting} />
        <Route path="/director" component={Director} />
        <Route path="/director/" component={Director} />
        <Route path="/tools/managersignaltoolkit" component={ToolsManagerSignalToolkit} />
        <Route path="/tools/managersignaltoolkit/" component={ToolsManagerSignalToolkit} />
        <Route path="/guardian/HawthornAFLW" component={GuardianHawthornAFLW} />
        <Route path="/guardian/HawthornAFLW/" component={GuardianHawthornAFLW} />
        <Route path="/guardian/hawthornaflw" component={GuardianHawthornAFLW} />
        <Route path="/guardian/hawthornaflw/" component={GuardianHawthornAFLW} />
        <Route path="/partners/NAB-HPP" component={PartnersNabHPP} />
        <Route path="/partners/NAB-HPP/" component={PartnersNabHPP} />
        <Route path="/partners/nab-hpp" component={PartnersNabHPP} />
        <Route path="/partners/nab-hpp/" component={PartnersNabHPP} />
        <Route path="/partners/eveda" component={PartnersNabHPP} />
        <Route path="/partners/eveda/" component={PartnersNabHPP} />
        <Route path="/partners/NAB-HPP/Performer" component={PartnersNabHPPPerformer} />
        <Route path="/partners/NAB-HPP/Performer/" component={PartnersNabHPPPerformer} />
        <Route path="/partners/NAB-HPP/performer" component={PartnersNabHPPPerformer} />
        <Route path="/partners/NAB-HPP/performer/" component={PartnersNabHPPPerformer} />
        <Route path="/partners/nab-hpp/performer" component={PartnersNabHPPPerformer} />
        <Route path="/partners/nab-hpp/performer/" component={PartnersNabHPPPerformer} />
        <Route path="/partners/NAB-HPP/coach" component={PartnersNabHPPCoach} />
        <Route path="/partners/NAB-HPP/coach/" component={PartnersNabHPPCoach} />
        <Route path="/partners/nab-hpp/coach" component={PartnersNabHPPCoach} />
        <Route path="/partners/nab-hpp/coach/" component={PartnersNabHPPCoach} />
        <Route path="/partners/NAB-HPP/events" component={PartnersNabHPPEvents} />
        <Route path="/partners/NAB-HPP/events/" component={PartnersNabHPPEvents} />
        <Route path="/partners/nab-hpp/events" component={PartnersNabHPPEvents} />
        <Route path="/partners/nab-hpp/events/" component={PartnersNabHPPEvents} />
        <Route path="/roi" component={ROI} />
        <Route path="/roi/" component={ROI} />
        <Route path="/industry" component={IndustryLanding} />
        <Route path="/industry/" component={IndustryLanding} />
        <Route path="/industry/legal" component={IndustryLegal} />
        <Route path="/industry/legal/" component={IndustryLegal} />
        <Route path="/industry/engineering" component={IndustryEngineering} />
        <Route path="/industry/engineering/" component={IndustryEngineering} />
        <Route path="/industry/health" component={IndustryHealth} />
        <Route path="/industry/health/" component={IndustryHealth} />
        <Route path="/industry/construction" component={IndustryConstruction} />
        <Route path="/industry/construction/" component={IndustryConstruction} />
        <Route path="/industry/accounting" component={IndustryAccounting} />
        <Route path="/industry/accounting/" component={IndustryAccounting} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="everperform-theme">
      <QueryClientProvider client={queryClient}>
        <LoadingProvider>
          <TooltipProvider>
            <Toaster />
            <Router />
          </TooltipProvider>
        </LoadingProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
