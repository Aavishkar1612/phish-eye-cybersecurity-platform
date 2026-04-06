import React from "react";
import AppRoutes from "./routes/AppRoutes";

// Context Providers
import { AuthProvider } from "./context/AuthContext";
import { ThreatProvider } from "./context/ThreatContext";

const App = () => {
  return (
    <AuthProvider>
      <ThreatProvider>
        {/* Use CSS variables instead of Bootstrap dark classes */}
        <div className="min-vh-100" style={{ background: "var(--bg)" }}>
          <AppRoutes />
        </div>
      </ThreatProvider>
    </AuthProvider>
  );
};

export default App;