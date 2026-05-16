import React, { useState } from 'react';
import { mockJobs } from './jobsData';

function App() {
  const [jobs] = useState(mockJobs);
  const [selectedSkill, setSelectedSkill] = useState('All');
  const [searchCompany, setSearchCompany] = useState('');

  const allSkills = ['All', 'React', 'JavaScript', 'Tailwind', 'CSS3'];

  // 🌟 Button click par chalne wala function
  const handleApply = (jobTitle, company) => {
    alert(`🎉 Application Sent Successfully!\n\nYour profile has been shared with ${company} for the "${jobTitle}" position.`);
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSkill = selectedSkill === 'All' || job.skills.includes(selectedSkill);
    const matchesCompany = job.company.toLowerCase().includes(searchCompany.toLowerCase()) ||
                           job.title.toLowerCase().includes(searchCompany.toLowerCase());
    return matchesSkill && matchesCompany;
  });

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans p-6">
      <div className="max-w-6xl mx-auto">
        {/* Navbar */}
        <header className="flex justify-between items-center border-b border-slate-800 pb-6 mb-10">
          <div>
            <h1 className="text-2xl font-black text-indigo-400 tracking-tight">WeWorkRemote_Hub</h1>
            <p className="text-slate-400 text-xs">Connecting Top Frontend Talent with Global IT Companies</p>
          </div>
          <button 
            onClick={() => alert("Post Job Feature Coming Soon!")}
            className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-5 py-2 rounded-xl text-sm transition-all shadow-lg"
          >
            Post a Remote Job
          </button>
        </header>

        {/* Filters Widget */}
        <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800 shadow-xl mb-8">
          <div className="mb-4">
            <input 
              type="text" 
              placeholder="Search by Job Title or Company Location..." 
              className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-indigo-500 text-slate-200 transition-colors"
              value={searchCompany}
              onChange={(e) => setSearchCompany(e.target.value)}
            />
          </div>
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-slate-400 text-xs font-bold mr-2 uppercase">Filter Tech:</span>
            {allSkills.map(skill => (
              <button
                key={skill}
                onClick={() => setSelectedSkill(skill)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                  selectedSkill === skill 
                    ? 'bg-indigo-500 text-white' 
                    : 'bg-slate-950 text-slate-400 border border-slate-800 hover:text-white'
                }`}
              >
                {skill}
              </button>
            ))}
          </div>
        </div>

        {/* Jobs Feed Grid */}
        <div className="space-y-4">
          {filteredJobs.map(job => (
            <div key={job.id} className="bg-slate-900 p-6 rounded-2xl border border-slate-800 hover:border-slate-700 transition-all shadow-md flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <span className="text-xs font-mono text-indigo-400 font-semibold">{job.id} • {job.type}</span>
                <h3 className="text-xl font-bold text-white mt-1">{job.title}</h3>
                <p className="text-slate-400 text-sm">{job.company}</p>
                
                <div className="flex gap-2 mt-3">
                  {job.skills.map((skill, index) => (
                    <span key={index} className="bg-slate-950 border border-slate-800 px-2.5 py-1 rounded-md text-xs font-medium text-slate-300">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex md:flex-col items-end justify-between w-full md:w-auto pt-4 md:pt-0 border-t md:border-t-0 border-slate-800">
                <div className="text-right mb-2">
                  <p className="text-lg font-black text-emerald-400">{job.budget}</p>
                  <p className="text-slate-500 text-xs font-medium">{job.experience} Required</p>
                </div>
                {/* 🌟 Yahan humne click action add kiya hai */}
                <button 
                  onClick={() => handleApply(job.title, job.company)}
                  className="mt-0 md:mt-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold px-4 py-2 rounded-lg transition-all active:scale-95 shadow-md"
                >
                  Apply Instantly
                </button>
              </div>
            </div>
          ))}

          {filteredJobs.length === 0 && (
            <p className="text-center text-slate-500 py-10">No matching remote frontend jobs found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;