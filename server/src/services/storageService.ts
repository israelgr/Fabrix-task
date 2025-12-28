import fs from 'fs';
import path from 'path';
import { config } from '../config';
import { Job, Application, StorageData } from '../models/types';

export class StorageService {
  private jobs: Job[] = [];
  private applications: Application[] = [];
  private jobsFilePath: string;
  private applicationsFilePath: string;

  constructor() {
    this.jobsFilePath = path.join(config.dataDir, 'jobs.json');
    this.applicationsFilePath = path.join(config.dataDir, 'applications.json');
  }

  async initialize(): Promise<void> {
    if (!fs.existsSync(config.dataDir)) {
      fs.mkdirSync(config.dataDir, { recursive: true });
    }

    if (fs.existsSync(this.jobsFilePath)) {
      try {
        const data = fs.readFileSync(this.jobsFilePath, 'utf-8');
        this.jobs = JSON.parse(data);
        console.log(`Loaded ${this.jobs.length} jobs from storage`);
      } catch (error) {
        console.error('Error loading jobs:', error);
        this.jobs = [];
      }
    } else {
      this.jobs = this.getDefaultJobs();
      await this.persistJobs();
    }

    if (fs.existsSync(this.applicationsFilePath)) {
      try {
        const data = fs.readFileSync(this.applicationsFilePath, 'utf-8');
        this.applications = JSON.parse(data);
        console.log(`Loaded ${this.applications.length} applications from storage`);
      } catch (error) {
        console.error('Error loading applications:', error);
        this.applications = [];
      }
    } else {
      this.applications = [];
      await this.persistApplications();
    }
  }

  private getDefaultJobs(): Job[] {
    return [
      {
        id: 'job-001',
        title: 'Senior Backend Developer',
        description: 'We are looking for an experienced backend developer to join our team and help build scalable microservices architecture. You will work on high-performance APIs, optimize database queries, and collaborate with cross-functional teams to deliver robust solutions.',
        requirements: [
          '5+ years of experience with Node.js',
          'Strong TypeScript skills',
          'Experience with REST API design',
          'Knowledge of SQL and NoSQL databases',
          'Familiarity with Docker and Kubernetes'
        ],
        createdAt: new Date().toISOString()
      },
      {
        id: 'job-002',
        title: 'Full-Stack Engineer',
        description: 'Join our product team to build innovative web applications from concept to deployment. You will be responsible for both frontend and backend development, working closely with designers and product managers.',
        requirements: [
          '3+ years of full-stack development experience',
          'Proficiency in React or Vue.js',
          'Backend experience with Node.js or Python',
          'Understanding of CI/CD pipelines',
          'Strong problem-solving skills'
        ],
        createdAt: new Date().toISOString()
      },
      {
        id: 'job-003',
        title: 'DevOps Engineer',
        description: 'We are seeking a DevOps Engineer to help us build and maintain our cloud infrastructure. You will work on automation, monitoring, and ensuring high availability of our services.',
        requirements: [
          '3+ years of DevOps experience',
          'Experience with AWS or GCP',
          'Strong knowledge of Linux systems',
          'Experience with Terraform or CloudFormation',
          'Kubernetes and Docker expertise'
        ],
        createdAt: new Date().toISOString()
      }
    ];
  }

  getJobs(): Job[] {
    return [...this.jobs];
  }

  getJobById(id: string): Job | undefined {
    return this.jobs.find(job => job.id === id);
  }

  getApplications(): Application[] {
    return [...this.applications];
  }

  getApplicationById(id: string): Application | undefined {
    return this.applications.find(app => app.id === id);
  }

  async createApplication(application: Application): Promise<Application> {
    this.applications.push(application);
    await this.persistApplications();
    return application;
  }

  async updateApplication(id: string, updates: Partial<Application>): Promise<Application | undefined> {
    const index = this.applications.findIndex(app => app.id === id);
    if (index === -1) return undefined;

    this.applications[index] = {
      ...this.applications[index],
      ...updates,
      updatedAt: new Date().toISOString()
    };

    await this.persistApplications();
    return this.applications[index];
  }

  private async persistJobs(): Promise<void> {
    try {
      fs.writeFileSync(this.jobsFilePath, JSON.stringify(this.jobs, null, 2));
    } catch (error) {
      console.error('Error persisting jobs:', error);
    }
  }

  private async persistApplications(): Promise<void> {
    try {
      fs.writeFileSync(this.applicationsFilePath, JSON.stringify(this.applications, null, 2));
    } catch (error) {
      console.error('Error persisting applications:', error);
    }
  }
}

export const storageService = new StorageService();
