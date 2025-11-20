import React from "react";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import TopCoures from "./components/TopCourses/TopCoures";
import LearnUs from "./components/LearnUs/LearnUs";
import WorksSystem from "./components/WorksSystem/WorksSystem";
import StudentsSaying from "./components/StudentsSaying/StudentsSaying";
import SuccessRate from "./components/SuccessRate/SuccessRate";
import Footer from "./components/Footer/Footer";

const App = () => {
  return (
    <div className="overflow-x-hidden ">
      <Navbar />
      <Hero />
      <TopCoures />
      <LearnUs />
      <WorksSystem />
      <StudentsSaying />
      <Footer/>
      {/* <SuccessRate /> */}
    </div>
  );
};

export default App;
