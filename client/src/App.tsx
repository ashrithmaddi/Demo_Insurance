import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import About from './pages/About';
import ClientSolutions from './pages/ClientSolutions';
import FinancialKnowledge from './pages/FinancialKnowledge';
import AgentsOpportunity from './pages/AgentsOpportunity';
import Contact from './pages/Contact';
import Business from './pages/Business';
import Calculators from './pages/Calculators';
import Agent from './pages/Agent';
import Dashboard from './pages/Dashboard';
import Knowledge from './pages/Knowledge';
import Login from './pages/Login';
import Register from './pages/Register';

const App = () => {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/client-solutions" element={<ClientSolutions />} />
        <Route path="/financial-knowledge" element={<FinancialKnowledge />} />
        <Route path="/agents-opportunity" element={<AgentsOpportunity />} />
        <Route path="/business" element={<Business />} />
        <Route path="/calculators" element={<Calculators />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/knowledge" element={<Knowledge />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/agent" element={<Agent />} />
    </Routes>
  );
};

export default App;

