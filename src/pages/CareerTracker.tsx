import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Briefcase, Calendar, Users, Plus, TrendingUp } from 'lucide-react';
import { useAuthStore } from '../stores/authStore';
import { JOB_STATUS_CONFIG } from '../constants/career';
import type { JobApplication, Interview, NetworkingContact } from '../constants/career';
import * as careerService from '../services/careerService';

export default function CareerTracker() {
   const navigate = useNavigate();
   const { userProfile } = useAuthStore();
   const [activeTab, setActiveTab] = useState<'jobs' | 'interviews' | 'network'>('jobs');
   const [jobApplications, setJobApplications] = useState<JobApplication[]>([]);
   const [interviews, setInterviews] = useState<Interview[]>([]);
   const [networkingContacts, setNetworkingContacts] = useState<NetworkingContact[]>([]);
   const [stats, setStats] = useState<any>({});

   useEffect(() => {
      if (userProfile) {
         loadCareerData();
      }
   }, [userProfile]);

   const loadCareerData = () => {
      if (!userProfile) return;

      const jobs = careerService.getJobApplications(userProfile.uid);
      const interviewsList = careerService.getInterviews(userProfile.uid);
      const contacts = careerService.getNetworkingContacts(userProfile.uid);
      const careerStats = careerService.getCareerStats(userProfile.uid);

      setJobApplications(jobs);
      setInterviews(interviewsList);
      setNetworkingContacts(contacts);
      setStats(careerStats);
   };

   const handleStatusChange = (jobId: string, newStatus: string) => {
      if (!userProfile) return;

      careerService.updateJobApplication(userProfile.uid, jobId, { status: newStatus as any });
      loadCareerData();
   };

   return (
      <div className="min-h-screen bg-background p-4 pb-24">
         <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
               <button
                  onClick={() => navigate('/dashboard')}
                  className="flex items-center gap-2 text-textSecondary hover:text-textPrimary transition"
               >
                  <ArrowLeft size={20} />
                  Back to Dashboard
               </button>
            </div>

            <h1 className="text-3xl font-bold text-textPrimary mb-2 flex items-center gap-2">
               <Briefcase size={28} />
               Career Tracker
            </h1>
            <p className="text-textSecondary mb-6">Manage your job search journey</p>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
               <div className="card p-4">
                  <div className="text-2xl font-bold text-primary">{stats.total || 0}</div>
                  <div className="text-xs text-textSecondary">Total Applications</div>
               </div>
               <div className="card p-4">
                  <div className="text-2xl font-bold text-blue">{stats.applied || 0}</div>
                  <div className="text-xs text-textSecondary">In Progress</div>
               </div>
               <div className="card p-4">
                  <div className="text-2xl font-bold text-purple">{stats.interviewing || 0}</div>
                  <div className="text-xs text-textSecondary">Interviewing</div>
               </div>
               <div className="card p-4">
                  <div className="text-2xl font-bold text-green">{stats.offers || 0}</div>
                  <div className="text-xs text-textSecondary">Offers</div>
               </div>
            </div>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto">
               <button
                  onClick={() => setActiveTab('jobs')}
                  className={`px-4 py-2 rounded-lg font-semibold transition whitespace-nowrap ${activeTab === 'jobs'
                        ? 'bg-primary text-white'
                        : 'bg-surface1 text-textSecondary hover:bg-surface2'
                     }`}
               >
                  <Briefcase size={16} className="inline mr-2" />
                  Job Applications
               </button>
               <button
                  onClick={() => setActiveTab('interviews')}
                  className={`px-4 py-2 rounded-lg font-semibold transition whitespace-nowrap ${activeTab === 'interviews'
                        ? 'bg-primary text-white'
                        : 'bg-surface1 text-textSecondary hover:bg-surface2'
                     }`}
               >
                  <Calendar size={16} className="inline mr-2" />
                  Interviews ({interviews.filter(i => !i.completed).length})
               </button>
               <button
                  onClick={() => setActiveTab('network')}
                  className={`px-4 py-2 rounded-lg font-semibold transition whitespace-nowrap ${activeTab === 'network'
                        ? 'bg-primary text-white'
                        : 'bg-surface1 text-textSecondary hover:bg-surface2'
                     }`}
               >
                  <Users size={16} className="inline mr-2" />
                  Network ({networkingContacts.length})
               </button>
            </div>

            {/* Content */}
            {activeTab === 'jobs' && (
               <div>
                  {/* Add Job Button */}
                  <button
                     onClick={() => navigate('/career/add-job')}
                     className="btn-primary w-full mb-6 flex items-center justify-center gap-2"
                  >
                     <Plus size={20} />
                     Add Job Application
                  </button>

                  {/* Job Kanban Board */}
                  {jobApplications.length === 0 ? (
                     <div className="card p-12 text-center">
                        <Briefcase size={64} className="mx-auto mb-4 text-textTertiary" />
                        <h3 className="text-xl font-semibold text-textPrimary mb-2">Start Tracking Jobs</h3>
                        <p className="text-textSecondary mb-6">Add your first job application to get started</p>
                        <button onClick={() => navigate('/career/add-job')} className="btn-primary">
                           <Plus size={20} />
                           Add First Job
                        </button>
                     </div>
                  ) : (
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {['wishlist', 'applied', 'screening', 'interview', 'offer', 'accepted', 'rejected'].map(
                           (status) => {
                              const statusConfig = JOB_STATUS_CONFIG[status];
                              const jobsInStatus = jobApplications.filter((j) => j.status === status);

                              return (
                                 <div key={status} className="card p-4">
                                    <div className="flex items-center gap-2 mb-3">
                                       <span>{statusConfig.emoji}</span>
                                       <h3 className="font-semibold text-textPrimary">{statusConfig.label}</h3>
                                       <span className="ml-auto text-xs text-textSecondary">
                                          {jobsInStatus.length}
                                       </span>
                                    </div>
                                    <div className="space-y-2">
                                       {jobsInStatus.map((job) => (
                                          <div
                                             key={job.id}
                                             className="bg-surface2 p-3 rounded cursor-pointer hover:bg-surface1 transition"
                                             onClick={() => navigate(`/career/job/${job.id}`)}
                                          >
                                             <div className="font-semibold text-textPrimary text-sm mb-1">
                                                {job.position}
                                             </div>
                                             <div className="text-xs text-textSecondary">{job.company}</div>
                                             {job.location && (
                                                <div className="text-xs text-textTertiary mt-1">
                                                   📍 {job.location}
                                                </div>
                                             )}
                                             {job.salary && (
                                                <div className="text-xs text-green mt-1">
                                                   💰 ${Math.round(job.salary.min / 1000)}k - $
                                                   {Math.round(job.salary.max / 1000)}k
                                                </div>
                                             )}
                                          </div>
                                       ))}
                                    </div>
                                 </div>
                              );
                           }
                        )}
                     </div>
                  )}
               </div>
            )}

            {activeTab === 'interviews' && (
               <div>
                  <button
                     onClick={() => navigate('/career/add-interview')}
                     className="btn-primary w-full mb-6 flex items-center justify-center gap-2"
                  >
                     <Plus size={20} />
                     Schedule Interview
                  </button>

                  {interviews.length === 0 ? (
                     <div className="card p-12 text-center">
                        <Calendar size={64} className="mx-auto mb-4 text-textTertiary" />
                        <h3 className="text-xl font-semibold text-textPrimary mb-2">No interviews scheduled</h3>
                        <p className="text-textSecondary">Your upcoming interviews will appear here</p>
                     </div>
                  ) : (
                     <div className="space-y-4">
                        {interviews
                           .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime())
                           .map((interview) => (
                              <div key={interview.id} className="card p-4">
                                 <div className="flex items-start justify-between">
                                    <div className="flex-1">
                                       <h3 className="font-semibold text-textPrimary mb-1">
                                          {interview.position} - {interview.company}
                                       </h3>
                                       <div className="text-sm text-textSecondary mb-2">
                                          📅 {new Date(interview.date).toLocaleDateString()} •{' '}
                                          {interview.duration} min • {interview.type}
                                       </div>
                                       {interview.notes && (
                                          <p className="text-sm text-textTertiary italic">{interview.notes}</p>
                                       )}
                                    </div>
                                    <span
                                       className={`px-3 py-1 rounded text-xs font-semibold ${interview.completed ? 'bg-green/20 text-green' : 'bg-blue/20 text-blue'
                                          }`}
                                    >
                                       {interview.completed ? '✓ Done' : 'Upcoming'}
                                    </span>
                                 </div>
                              </div>
                           ))}
                     </div>
                  )}
               </div>
            )}

            {activeTab === 'network' && (
               <div>
                  <button
                     onClick={() => navigate('/career/add-contact')}
                     className="btn-primary w-full mb-6 flex items-center justify-center gap-2"
                  >
                     <Plus size={20} />
                     Add Contact
                  </button>

                  {networkingContacts.length === 0 ? (
                     <div className="card p-12 text-center">
                        <Users size={64} className="mx-auto mb-4 text-textTertiary" />
                        <h3 className="text-xl font-semibold text-textPrimary mb-2">Build Your Network</h3>
                        <p className="text-textSecondary">Track your professional connections</p>
                     </div>
                  ) : (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {networkingContacts.map((contact) => (
                           <div key={contact.id} className="card p-4">
                              <h3 className="font-semibold text-textPrimary mb-1">{contact.name}</h3>
                              <div className="text-sm text-textSecondary mb-2">
                                 {contact.position} at {contact.company}
                              </div>
                              <div className="text-xs text-textTertiary capitalize mb-2">
                                 {contact.relationship} • {contact.platform}
                              </div>
                              <div className="text-xs text-textSecondary">
                                 Last contact: {new Date(contact.lastContact).toLocaleDateString()}
                              </div>
                           </div>
                        ))}
                     </div>
                  )}
               </div>
            )}
         </div>
      </div>
   );
}
