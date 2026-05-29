import "./App.css";
import LandingPage from "@/pages/LandingPage";
import PasswordGate from "@/components/landing/PasswordGate";

function App() {
  return (
    <PasswordGate>
      <LandingPage />
    </PasswordGate>
  );
}

export default App;
