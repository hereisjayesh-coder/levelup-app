/**
 * Career Service - LocalStorage implementation
 */

import type { JobApplication, Interview, NetworkingContact } from '../constants/career';

const STORAGE_KEYS = {
   JOB_APPLICATIONS: 'levelup_job_applications',
   INTERVIEWS: 'levelup_interviews',
   NETWORKING: 'levelup_networking',
};

// ========== JOB APPLICATIONS ==========

export function getJobApplications(uid: string): JobApplication[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.JOB_APPLICATIONS}_${uid}`);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error reading job applications:', error);
      return [];
   }
}

export function addJobApplication(uid: string, application: Omit<JobApplication, 'id'>): JobApplication {
   try {
      const applications = getJobApplications(uid);
      const newApp: JobApplication = {
         ...application,
         id: `job_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
      applications.push(newApp);
      localStorage.setItem(`${STORAGE_KEYS.JOB_APPLICATIONS}_${uid}`, JSON.stringify(applications));
      return newApp;
   } catch (error) {
      console.error('Error adding job application:', error);
      throw error;
   }
}

export function updateJobApplication(uid: string, id: string, updates: Partial<JobApplication>): void {
   try {
      const applications = getJobApplications(uid);
      const index = applications.findIndex(app => app.id === id);
      if (index !== -1) {
         applications[index] = { ...applications[index], ...updates };
         localStorage.setItem(`${STORAGE_KEYS.JOB_APPLICATIONS}_${uid}`, JSON.stringify(applications));
      }
   } catch (error) {
      console.error('Error updating job application:', error);
      throw error;
   }
}

export function deleteJobApplication(uid: string, id: string): void {
   try {
      const applications = getJobApplications(uid).filter(app => app.id !== id);
      localStorage.setItem(`${STORAGE_KEYS.JOB_APPLICATIONS}_${uid}`, JSON.stringify(applications));
   } catch (error) {
      console.error('Error deleting job application:', error);
      throw error;
   }
}

// ========== INTERVIEWS ==========

export function getInterviews(uid: string): Interview[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.INTERVIEWS}_${uid}`);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error reading interviews:', error);
      return [];
   }
}

export function addInterview(uid: string, interview: Omit<Interview, 'id'>): Interview {
   try {
      const interviews = getInterviews(uid);
      const newInterview: Interview = {
         ...interview,
         id: `interview_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
      interviews.push(newInterview);
      localStorage.setItem(`${STORAGE_KEYS.INTERVIEWS}_${uid}`, JSON.stringify(interviews));
      return newInterview;
   } catch (error) {
      console.error('Error adding interview:', error);
      throw error;
   }
}

export function updateInterview(uid: string, id: string, updates: Partial<Interview>): void {
   try {
      const interviews = getInterviews(uid);
      const index = interviews.findIndex(i => i.id === id);
      if (index !== -1) {
         interviews[index] = { ...interviews[index], ...updates };
         localStorage.setItem(`${STORAGE_KEYS.INTERVIEWS}_${uid}`, JSON.stringify(interviews));
      }
   } catch (error) {
      console.error('Error updating interview:', error);
      throw error;
   }
}

// ========== NETWORKING ==========

export function getNetworkingContacts(uid: string): NetworkingContact[] {
   try {
      const data = localStorage.getItem(`${STORAGE_KEYS.NETWORKING}_${uid}`);
      return data ? JSON.parse(data) : [];
   } catch (error) {
      console.error('Error reading networking contacts:', error);
      return [];
   }
}

export function addNetworkingContact(uid: string, contact: Omit<NetworkingContact, 'id'>): NetworkingContact {
   try {
      const contacts = getNetworkingContacts(uid);
      const newContact: NetworkingContact = {
         ...contact,
         id: `contact_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      };
      contacts.push(newContact);
      localStorage.setItem(`${STORAGE_KEYS.NETWORKING}_${uid}`, JSON.stringify(contacts));
      return newContact;
   } catch (error) {
      console.error('Error adding networking contact:', error);
      throw error;
   }
}

export function updateNetworkingContact(uid: string, id: string, updates: Partial<NetworkingContact>): void {
   try {
      const contacts = getNetworkingContacts(uid);
      const index = contacts.findIndex(c => c.id === id);
      if (index !== -1) {
         contacts[index] = { ...contacts[index], ...updates };
         localStorage.setItem(`${STORAGE_KEYS.NETWORKING}_${uid}`, JSON.stringify(contacts));
      }
   } catch (error) {
      console.error('Error updating networking contact:', error);
      throw error;
   }
}

// ========== STATS ==========

export function getCareerStats(uid: string): {
   total: number;
   applied: number;
   interviewing: number;
   offers: number;
   responseRate: number;
} {
   const applications = getJobApplications(uid);

   return {
      total: applications.length,
      applied: applications.filter(a => ['applied', 'screening', 'interview'].includes(a.status)).length,
      interviewing: applications.filter(a => a.status === 'interview').length,
      offers: applications.filter(a => a.status === 'offer').length,
      responseRate: applications.length > 0
         ? Math.round((applications.filter(a => a.status !== 'wishlist' && a.status !== 'applied').length / applications.length) * 100)
         : 0,
   };
}
