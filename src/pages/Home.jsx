import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, MapPin, BriefcaseBusiness, Building2, Star, FileText, CircleCheck, Rocket, Wifi } from 'lucide-react';
import { useApp } from '../context/JobsContext';
import JobCard from '../components/JobCard';
import { Loading, ErrorState } from '../components/States';

export default function Home() {
  const { jobs, loading, error, loadJobs, isDemoFallback } = useApp();
  const navigate = useNavigate();
  const companies = new Set(jobs.map(job => job.company_name).filter(Boolean)).size;
  const remoteJobs = jobs.filter(job => job.remote).length;
  function searchJobs(event) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    navigate(`/jobs?q=${encodeURIComponent(form.get('q') || '')}&location=${encodeURIComponent(form.get('location') || '')}`);
  }
  return <>
    <section className="tb-hero"><div className="container tb-hero-inner">
      <div className="tb-hero-copy"><h1>Find the role that<br/>moves you <span>forward.</span></h1><p>Discover amazing career opportunities, apply with ease,<br className="desktop-break"/> and track your journey — all in one place.</p>
        <form className="tb-search" onSubmit={searchJobs}><label><BriefcaseBusiness/><input name="q" placeholder="Job title or company..." aria-label="Job title or company"/></label><label><MapPin/><input name="location" placeholder="Location..." aria-label="Location"/></label><button><Search/> Search Jobs</button></form>
        <div className="tb-stats"><div><BriefcaseBusiness/><span><strong>{jobs.length || '—'}</strong><small>Jobs loaded</small></span></div><div><Building2/><span><strong>{companies || '—'}</strong><small>Companies</small></span></div><div><Wifi/><span><strong>{remoteJobs || '—'}</strong><small>Remote roles</small></span></div><div><Star/><span><strong>Live</strong><small>Job feed</small></span></div></div>
      </div>
      <div className="tb-hero-visual"><div className="tb-blue-orb orb-a"/><div className="tb-blue-orb orb-b"/><div className="tb-dot-pattern"/><div className="tb-laptop"><div className="tb-laptop-screen"><div className="tb-screen-top"><i/><i/><i/><span>talentbridge / career</span></div><div className="tb-screen-content"><div className="tb-screen-icon"><BriefcaseBusiness size={34}/></div><strong>Build Your<br/>Dream Career</strong><div className="tb-growth"><i/><i/><i/><i/><i/><b>↗</b></div></div></div><div className="tb-laptop-base"/></div><div className="tb-visual-caption"><span><CircleCheck/></span><div><strong>Your next chapter starts here</strong><small>Discover. Apply. Grow.</small></div></div></div>
    </div></section>
    <section className="tb-featured container"><div className="tb-section-title"><h2>Featured opportunities</h2><p>Explore some of the latest jobs from our live job feed</p><i/></div>
      {isDemoFallback && <div className="notice">Demo listings are shown because the live job service could not be reached. These are sample roles, not live vacancies.</div>}
      {error && !isDemoFallback ? <ErrorState message={error} onRetry={() => loadJobs(1)}/> : loading ? <Loading/> : jobs.length ? <div className="tb-featured-grid">{jobs.slice(0,4).map(job=><JobCard key={job.slug} job={job}/>)}</div> : <div className="tb-no-jobs">No job listings are available right now. <button onClick={()=>loadJobs(1)}>Try again</button></div>}
      <div className="tb-all-jobs"><Link to="/jobs">Explore all jobs <ArrowRight/></Link></div>
    </section>
    <section className="tb-how"><div className="container tb-how-inner"><div><div className="tb-section-title"><h2>How it works</h2><p>Get hired in just a few simple steps</p></div><div className="tb-steps"><div><span><Search/></span><section><strong>1. Search Jobs</strong><p>Find the perfect job using smart search and filters.</p></section></div><div><span><FileText/></span><section><strong>2. Apply Easily</strong><p>Submit your application with your experience and skills.</p></section></div><div><span><CircleCheck/></span><section><strong>3. Track Progress</strong><p>Monitor your application status from your dashboard.</p></section></div></div></div><aside className="tb-cta-card"><div><h3>Ready to take the next step?</h3><p>Start exploring opportunities and keep your applications organized with TalentBridge.</p><Link to="/register">Create Free Account <ArrowRight/></Link></div><Rocket className="tb-rocket"/></aside></div></section>
  </>;
}
