import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Programs from "./components/Programs";
import PlanFinder from "./components/PlanFinder";
import Timings from "./components/Timings";
import Plans from "./components/Plans";
import TrialForm from "./components/TrialForm";
import Footer from "./components/Footer";
import Gallery from "./components/Gallery";


export default function App() {
const [booking, setBooking] = useState({ program: "", group: "", time: "", plan: "", billing: ""  });
const updateBooking = (data) => setBooking((prev) => ({ ...prev, ...data }));

  return (
    <>
      <Navbar />
      <main>
        <Hero />
       <Programs onBook={updateBooking} />
       <PlanFinder onBook={updateBooking} />
<Timings onBook={updateBooking} />
<Gallery />
<Plans onSelect={(plan, billing) => updateBooking({ plan, billing })} />
  <TrialForm booking={booking} onChange={updateBooking} />
      </main>
      <Footer />
    </>
  );
}