# Full-Stack Interview Task – Job Application & AI Screening

**Tools allowed:** IDE of choice, Git, Copilot, internet  
**Focus:** Architecture, API design, frontend, backend, AI integration, trade-offs  
**Not required:** Perfect UI, authentication, production-grade AI accuracy

---

## Problem Statement

Build a small web application where:

- A company can publish job openings
- Candidates can browse jobs and view job details
- A candidate can apply to a job by uploading their CV
- An AI process evaluates the CV against job requirements
- The system recommends whether to invite the candidate to an interview

You may choose any frontend and backend technologies.

---

## Functional Scope

- Jobs listing & job details
- CV upload per job
- AI-based recommendation

---

## Step 1 – Job Listings & Job Details

### Task
Implement job listings and job detail views.

Each job should include:
- Title
- Description
- Requirements (free text or bullet points)

### Expectations
- Jobs may be hardcoded, stored in memory, or in a simple database
- Frontend should display:
  - A list of jobs
  - A job details page

### Definition of Done (DoD)
- User can view a list of jobs
- User can click a job to view full details
- Backend exposes APIs such as:
  - `GET /jobs`
  - `GET /jobs/:id`
- Frontend consumes backend APIs correctly

---

## Step 2 – CV Upload & Job Application

### Task
Allow candidates to apply to a job by uploading a CV.

### Expectations
- CV upload as .txt file
- No authentication required
- Basic validation (file type / size)

### Definition of Done (DoD)
- Job details page includes an application form
- User can upload a CV and provide an email address
- Backend receives:
  - Job ID
  - Candidate email
  - CV file
- CV content is stored or minimally parsed

---

## Step 3 – AI Recommendation Logic

### Task
Analyze the uploaded CV against job requirements to decide whether to recommend an interview.

### Expectations
- Using an LLM for review

### Recommendation Output
- `RECOMMENDED` or `NOT_RECOMMENDED`
- An explanation

### Definition of Done (DoD)
- AI evaluation runs automatically after CV upload
- Backend produces a clear recommendation result
- Code clearly shows:
  - Inputs: CV content + job requirements
  - Output: recommendation decision
- Candidate can explain the logic used

---

## Step 4 – Basic UI Feedback

### Task
Provide minimal UI feedback to the user.

### Expectations
- Simple, functional UI
- No advanced styling required

### Definition of Done (DoD)
- User can see:
  - Successful or failed CV upload
  - AI recommendation result
  - Interview invitation confirmation
- Errors are handled gracefully and communicated to the user

---  

## Setup
- `.env` file with `OPENAI_API_KEY` for you to use with LLMs

---

## Notes to Candidate

- You are not expected to finish everything perfectly
- Prioritize core functionality and clear reasoning
