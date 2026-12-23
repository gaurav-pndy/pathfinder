import { useEffect } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { MotionConfig } from "motion/react";
import AppLayout from "./layout/AppLayout";
import HomePage from "./pages/home/HomePage";
import CreateTrip from "./pages/create-trip/CreateTrip";
import ViewTrip from "./pages/view-trip/[tripid]/ViewTrip";
import MyTrips from "./pages/my-trips/MyTrips";
import NotFound from "./pages/NotFound";
import { initSmooth } from "./lib/smooth";

export default function App() {
  useEffect(initSmooth, []);
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AppLayout>
          {(Outlet) => (
            <Routes location={Outlet.location} key={Outlet.key}>
              <Route path="/" element={<HomePage />} />
              <Route path="/create-trip" element={<CreateTrip />} />
              <Route path="/view-trip/:tripid" element={<ViewTrip />} />
              <Route path="/my-trips" element={<MyTrips />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          )}
        </AppLayout>
      </BrowserRouter>
    </MotionConfig>
  );
}
