import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index.tsx";
import Landing from "./pages/Landing.tsx";
import Login from "./pages/Login.tsx";
import Signup from "./pages/Signup.tsx";
import EmployeeLayout from "./pages/employee/EmployeeLayout.tsx";
import EmployeeHome from "./pages/employee/EmployeeHome.tsx";
import AIAssistant from "./pages/employee/AIAssistant.tsx";
import MyTickets from "./pages/employee/MyTickets.tsx";
import KnowledgeBase from "./pages/employee/KnowledgeBase.tsx";
import RequestAccess from "./pages/employee/RequestAccess.tsx";
import EmployeeProfile from "./pages/employee/EmployeeProfile.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          {/* Employee Dashboard */}
          <Route path="/employee" element={<EmployeeLayout />}>
            <Route index element={<EmployeeHome />} />
            <Route path="ai-assistant" element={<AIAssistant />} />
            <Route path="tickets" element={<MyTickets />} />
            <Route path="knowledge-base" element={<KnowledgeBase />} />
            <Route path="request-access" element={<RequestAccess />} />
            <Route path="profile" element={<EmployeeProfile />} />
          </Route>
          {/* Legacy index */}
          <Route path="/dashboard" element={<Index />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
