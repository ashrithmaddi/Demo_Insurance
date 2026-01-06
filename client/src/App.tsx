import { Route, Routes } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Company from './pages/Company';
import FinancialKnowledge from './pages/FinancialKnowledge';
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
        <Route path="/company" element={<Company />} />
        <Route path="/financial-knowledge" element={<FinancialKnowledge />} />
        <Route path="/calculators" element={<Calculators />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/knowledge" element={<Knowledge />} />
      </Route>
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/agent" element={<Agent />} />
    </Routes>
  );
};

export default App;

