import {Navbar} from "./components/Navbar";
import {Cards} from "./components/Cards"
import {jobs} from "./data/job.js";
import {useEffect, useState} from "react";
import {Routes, Route, BrowserRouter} from "react-router-dom";
import { JobDetail } from "./components/JobDetails.js";

function App() {

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/homepage" element = {<Cards jobsData={jobs}/>} />
        <Route path="/jobs/:id" element = {<JobDetail />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
