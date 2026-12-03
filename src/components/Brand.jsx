import React from 'react';
import { Link } from 'react-router-dom';
import { BriefcaseBusiness } from 'lucide-react';
export default function Brand() { return <Link className="brand" to="/"><span className="brand-mark"><BriefcaseBusiness size={20}/></span><span>Talent<span>Bridge</span></span></Link>; }
