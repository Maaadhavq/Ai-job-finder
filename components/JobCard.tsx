import React from 'react';
import { Job } from '../types';
import { LocationIcon } from './icons';

interface JobCardProps {
  job: Job;
  style?: React.CSSProperties;
}

const JobCard: React.FC<JobCardProps> = ({ job, style }) => {
  return (
    <div 
        className="bg-dark-card border border-dark-border rounded-lg p-6 shadow-lg transition-transform duration-300 hover:scale-[1.02] hover:border-brand-primary/50 opacity-0"
        style={style}
    >
      <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
        <div className="flex-1">
            <h3 className="text-xl font-bold text-light-text">{job.title}</h3>
            <p className="text-md text-brand-secondary font-semibold">{job.company}</p>
            <div className="flex items-center gap-2 text-sm text-medium-text mt-2">
                <LocationIcon className="h-4 w-4" />
                <span>{job.location}</span>
            </div>
        </div>
        <a
            href={job.url}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap inline-block bg-brand-primary text-white font-bold py-2 px-4 rounded-md hover:bg-brand-secondary transition-colors duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
        >
            View Posting
        </a>
      </div>
      <p className="text-medium-text text-sm mt-4 border-t border-dark-border pt-4">{job.description}</p>
    </div>
  );
};

export default JobCard;