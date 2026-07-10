import { useEffect, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Loader from "./components/loader";

// Footer Pages
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsConditions from "./pages/TermsConditions";
import Security from "./pages/Security";
import Cookies from "./pages/Cookies";

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const minTime = new Promise((resolve) =>
      setTimeout(resolve, 1800)
    );

    const pageReady =
      document.readyState === "complete"
        ? Promise.resolve()
        : new Promise((resolve) =>
            window.addEventListener("load", resolve, {
              once: true,
            })
          );

    Promise.all([minTime, pageReady]).then(() =>
      setLoading(false)
    );
  }, []);

  return (
    <BrowserRouter>
      <Loader show={loading} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/privacy-policy"
          element={<PrivacyPolicy />}
        />

        <Route
          path="/terms-conditions"
          element={<TermsConditions />}
        />

        <Route
          path="/security-policy"
          element={<Security />}
        />

        <Route
          path="/cookies-policy"
          element={<Cookies />}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;