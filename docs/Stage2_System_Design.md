# STAGE 2: SYSTEM DESIGN

## PLACEMENT PORTAL MANAGEMENT SYSTEM

---

**Project Title:** Placement Portal Management System  
**Technology:** React.js | Node.js/Express | PostgreSQL  
**Phase:** II - System Design  
**Submission Date:** 20th January 2025

---

## 1. CODING STANDARDS

### 1.1 Variable Naming Conventions

- **Local Variables**
  - Use camelCase format
  - Examples: `studentName`, `jobTitle`, `applicationStatus`
  
- **Constants**
  - Use UPPER_SNAKE_CASE format
  - Examples: `MAX_FILE_SIZE`, `JWT_EXPIRY`, `API_BASE_URL`
  
- **Boolean Variables**
  - Use is/has/can prefix
  - Examples: `isApproved`, `hasResume`, `canApply`
  
- **Arrays**
  - Use plural nouns
  - Examples: `students`, `applications`, `placements`
  
- **Database Columns**
  - Use snake_case format
  - Examples: `full_name`, `created_at`, `student_id`

### 1.2 Function Naming Conventions

- **Action Functions**
  - Format: verb + Noun
  - Examples: `createJob()`, `updateProfile()`, `deleteApplication()`
  
- **Event Handlers**
  - Format: handle + Event
  - Examples: `handleSubmit()`, `handleChange()`, `handleLogin()`
  
- **API Functions**
  - Format: HTTP verb + Resource
  - Examples: `getStudents()`, `postJob()`, `putApplication()`
  
- **Utility Functions**
  - Format: Descriptive action
  - Examples: `formatPackage()`, `validateEmail()`, `hashPassword()`
  
- **Async Functions**
  - Format: load/fetch prefix
  - Examples: `loadData()`, `fetchPlacements()`

### 1.3 Comment Standards

- **File Header Comments**
  - Purpose: Describe file purpose
  - Format: JSDoc block at top of file
  - Example:
    ```
    /**
     * Placement Model
     * Stores successful placement records for gallery display
     */
    ```

- **Function Comments**
  - Purpose: Describe what function does
  - Format: JSDoc with @param, @returns
  - Example:
    ```
    /**
     * Get placement gallery (public)
     * @route GET /api/public/placement-gallery
     * @access Public
     */
    ```

- **Inline Comments**
  - Purpose: Explain complex logic
  - Format: Single line // comment
  - Example: `// Clear existing data before seeding`

- **TODO Comments**
  - Purpose: Mark future improvements
  - Format: `// TODO: description`

---

## 2. ENTITY RELATIONSHIP DIAGRAM (ERD)

### 2.1 Database Entities

- **Users Table**
  - Primary Key: id (UUID)
  - Purpose: Base authentication table for all users
  - Fields: email, password, role, created_at

- **Students Table**
  - Primary Key: id (UUID)
  - Foreign Key: user_id → Users
  - Purpose: Student profile information
  - Fields: full_name, department, cgpa, graduation_year, skills, resume_url, is_approved

- **Recruiters Table**
  - Primary Key: id (UUID)
  - Foreign Key: user_id → Users
  - Purpose: Company recruiter profiles
  - Fields: company_name, company_website, contact_person, is_verified

- **Jobs Table**
  - Primary Key: id (UUID)
  - Foreign Key: recruiter_id → Recruiters
  - Purpose: Job postings by recruiters
  - Fields: title, description, location, package, job_type, deadline, status

- **Applications Table**
  - Primary Key: id (UUID)
  - Foreign Keys: job_id → Jobs, student_id → Students
  - Purpose: Student applications to jobs
  - Fields: status, applied_at, updated_at

- **Interviews Table**
  - Primary Key: id (UUID)
  - Foreign Key: application_id → Applications
  - Purpose: Scheduled interviews
  - Fields: scheduled_at, venue, mode, notes

- **Placements Table**
  - Primary Key: id (UUID)
  - Foreign Keys: student_id → Students, job_id → Jobs
  - Purpose: Successful placement records
  - Fields: company_name, package, placement_year, is_featured

- **Notifications Table**
  - Primary Key: id (UUID)
  - Foreign Key: user_id → Users
  - Purpose: System notifications
  - Fields: message, type, is_read, created_at

### 2.2 Relationship Types

- **One-to-One Relationships**
  - Users → Students (Each user has one student profile)
  - Users → Recruiters (Each user has one recruiter profile)

- **One-to-Many Relationships**
  - Recruiters → Jobs (One recruiter posts multiple jobs)
  - Jobs → Applications (One job receives multiple applications)
  - Students → Applications (One student submits multiple applications)
  - Applications → Interviews (One application has multiple interview rounds)
  - Students → Placements (One student can have multiple placements)
  - Users → Notifications (One user receives multiple notifications)

- **Many-to-Many Relationships**
  - Students ↔ Jobs (Through Applications table)
    - One student can apply to many jobs
    - One job can receive applications from many students

### 2.3 ERD Diagram

```
┌─────────────┐       ┌─────────────┐       ┌─────────────┐
│   USERS     │       │  STUDENTS   │       │ APPLICATIONS│
├─────────────┤       ├─────────────┤       ├─────────────┤
│ id (PK)     │───┐   │ id (PK)     │───┐   │ id (PK)     │
│ email       │   │   │ user_id (FK)│◄──┘   │ job_id (FK) │◄──┐
│ password    │   │   │ full_name   │       │ student_id  │◄──┼──┐
│ role        │   │   │ department  │       │ status      │   │  │
│ created_at  │   │   │ cgpa        │       │ applied_at  │   │  │
└─────────────┘   │   │ is_approved │       └─────────────┘   │  │
                  │   └─────────────┘              │          │  │
                  │                                ▼          │  │
                  │   ┌─────────────┐       ┌─────────────┐   │  │
                  │   │ RECRUITERS  │       │ INTERVIEWS  │   │  │
                  │   ├─────────────┤       ├─────────────┤   │  │
                  └──►│ id (PK)     │       │ id (PK)     │   │  │
                      │ user_id (FK)│       │ app_id (FK) │◄──┘  │
                      │ company_name│       │ scheduled_at│      │
                      │ is_verified │       │ venue       │      │
                      └─────────────┘       │ mode        │      │
                             │              └─────────────┘      │
                             ▼                                   │
                      ┌─────────────┐       ┌─────────────┐      │
                      │    JOBS     │       │ PLACEMENTS  │      │
                      ├─────────────┤       ├─────────────┤      │
                      │ id (PK)     │───────│ id (PK)     │      │
                      │ recruiter_id│       │ student_id  │◄─────┘
                      │ title       │       │ job_id (FK) │
                      │ package     │       │ company_name│
                      │ deadline    │       │ package     │
                      │ status      │       │ is_featured │
                      └─────────────┘       └─────────────┘
```

---

## 3. DATA FLOW DIAGRAMS (DFD)

### 3.1 Level 0 DFD (Context Diagram)

- **External Entities:**
  - Student
  - Recruiter
  - Admin
  - Public User

- **Central Process:**
  - Placement Portal Management System

- **Data Flows:**
  - Student → System:
    - Registration data
    - Profile information
    - Job applications
  - System → Student:
    - Job listings
    - Application status
    - Interview schedules
  - Recruiter → System:
    - Company profile
    - Job postings
    - Application updates
  - System → Recruiter:
    - Candidate list
    - Application details
  - Admin → System:
    - Approvals
    - Placement records
  - System → Admin:
    - Dashboard statistics
    - User lists
  - Public User → System:
    - Gallery view request
  - System → Public User:
    - Placement gallery data

```
                    ┌─────────────────────────────────────┐
                    │                                     │
    ┌──────────┐    │                                     │    ┌──────────┐
    │ Student  │◄───┼─── Job Listings, Status, Schedule   │    │  Admin   │
    │          │────┼──► Registration, Profile, Apply     │◄───┼──► Stats │
    └──────────┘    │                                     │    └──────────┘
                    │      PLACEMENT PORTAL               │
                    │      MANAGEMENT SYSTEM              │
    ┌──────────┐    │                                     │    ┌──────────┐
    │Recruiter │◄───┼─── Candidates, Applications         │    │  Public  │
    │          │────┼──► Jobs, Updates, Schedules         │◄───┼──► Gallery│
    └──────────┘    │                                     │    └──────────┘
                    │                                     │
                    └─────────────────────────────────────┘
```

### 3.2 Level 1 DFD

- **Process 1.0: User Authentication**
  - Input: Login credentials from users
  - Output: Authentication token, role identification
  - Data Store: D1 (Users)

- **Process 2.0: Profile Management**
  - Input: Profile data from Students/Recruiters
  - Output: Updated profile confirmation
  - Data Stores: D2 (Students), D3 (Recruiters)

- **Process 3.0: Job Management**
  - Input: Job details from Recruiters, Approval from Admin
  - Output: Published job listings
  - Data Store: D4 (Jobs)

- **Process 4.0: Application Processing**
  - Input: Application from Students, Status updates from Recruiters
  - Output: Application status, notifications
  - Data Store: D5 (Applications)

- **Process 5.0: Interview Scheduling**
  - Input: Schedule details from Recruiters
  - Output: Interview notifications to Students
  - Data Store: D6 (Interviews)

- **Process 6.0: Placement Recording**
  - Input: Selection status, placement details
  - Output: Placement record, gallery update
  - Data Store: D7 (Placements)

```
┌──────────┐                                          ┌──────────┐
│ Student  │──────┐                          ┌────────│  Admin   │
└──────────┘      │                          │        └──────────┘
                  ▼                          ▼
            ┌──────────┐              ┌──────────┐
            │   1.0    │              │   3.0    │
            │ User     │◄────────────►│   Job    │
            │ Auth     │              │ Manage   │
            └────┬─────┘              └────┬─────┘
                 │                         │
                 ▼                         ▼
            ┌─────────┐               ┌─────────┐
            │D1: Users│               │D4: Jobs │
            └─────────┘               └─────────┘
                 │                         │
                 ▼                         ▼
            ┌──────────┐              ┌──────────┐
            │   2.0    │              │   4.0    │
            │ Profile  │              │ Applic-  │
            │ Manage   │              │ ation    │
            └────┬─────┘              └────┬─────┘
                 │                         │
      ┌──────────┼──────────┐              │
      ▼          ▼          ▼              ▼
┌─────────┐┌─────────┐┌─────────┐    ┌─────────┐
│D2:Stud- ││D3:Recr- ││D5:Appli-│    │D6:Inter-│
│ents     ││uiters   ││cations  │    │views    │
└─────────┘└─────────┘└─────────┘    └─────────┘
                           │              │
                           ▼              │
                      ┌──────────┐        │
                      │   6.0    │◄───────┘
                      │Placement │
                      │ Record   │
                      └────┬─────┘
                           │
                           ▼
                      ┌─────────┐
                      │D7:Place-│
                      │ments    │
                      └─────────┘
```

---

## 4. USE CASE DIAGRAMS

### 4.1 Actor Identification

- **Primary Actors:**
  - Student
    - Role: Registered student seeking placement
    - Goals: Find jobs, apply, track status
  - Recruiter
    - Role: Company HR representative
    - Goals: Post jobs, hire candidates
  - Admin
    - Role: Placement cell administrator
    - Goals: Manage system, record placements

- **Secondary Actors:**
  - Public User
    - Role: Unregistered visitor
    - Goals: View placement gallery

### 4.2 Use Cases by Actor

- **Student Use Cases:**
  - UC01: Register Account
  - UC02: Login to System
  - UC03: Update Profile
  - UC04: Upload Resume
  - UC05: Browse Available Jobs
  - UC06: Apply for Job
  - UC07: Track Application Status
  - UC08: View Interview Schedule

- **Recruiter Use Cases:**
  - UC09: Register Company
  - UC10: Post New Job
  - UC11: View Applications
  - UC12: Shortlist Candidates
  - UC13: Schedule Interview
  - UC14: Select/Reject Candidate

- **Admin Use Cases:**
  - UC15: Approve Student Accounts
  - UC16: Verify Recruiter Accounts
  - UC17: Approve Job Postings
  - UC18: Record Placements
  - UC19: View Dashboard Statistics
  - UC20: Manage Placement Gallery

- **Public User Use Cases:**
  - UC21: View Placement Gallery

### 4.3 Use Case Descriptions

- **UC06: Apply for Job**
  - Actor: Student
  - Preconditions:
    - Student is logged in
    - Student account is approved
    - Job deadline has not passed
  - Main Flow:
    1. Student browses available jobs
    2. Student selects a job to view details
    3. Student clicks "Apply" button
    4. System validates eligibility (CGPA, skills)
    5. System creates application record
    6. System displays success message
  - Postconditions:
    - Application created with status "Applied"
    - Notification sent to recruiter
  - Exceptions:
    - E1: Already applied → Show error message
    - E2: Not eligible → Show eligibility error
    - E3: Deadline passed → Show deadline error

- **UC14: Select/Reject Candidate**
  - Actor: Recruiter
  - Preconditions:
    - Recruiter is logged in
    - Application exists with status "Shortlisted" or "Interviewed"
  - Main Flow:
    1. Recruiter views application list
    2. Recruiter selects an application
    3. Recruiter reviews candidate details
    4. Recruiter clicks "Select" or "Reject"
    5. System updates application status
    6. If selected, system creates placement record
  - Postconditions:
    - Application status updated
    - Notification sent to student
    - Placement recorded (if selected)

---

## 5. FLOWCHARTS

### 5.1 System Flow Chart

```
                              ┌─────────────┐
                              │   START     │
                              └──────┬──────┘
                                     │
                                     ▼
                              ┌─────────────┐
                              │ User Login  │
                              └──────┬──────┘
                                     │
                              ┌──────┴──────┐
                              │  Valid?     │
                              └──────┬──────┘
                         No ◄────────┼────────► Yes
                         │           │             │
                         ▼           │             ▼
                  ┌──────────┐       │      ┌─────────────┐
                  │Show Error│       │      │ Check Role  │
                  └────┬─────┘       │      └──────┬──────┘
                       │             │             │
                       └─────────────┘    ┌────────┼────────┐
                                          │        │        │
                                          ▼        ▼        ▼
                                    ┌────────┐┌────────┐┌────────┐
                                    │Student ││Recruiter│Admin  │
                                    │Dash    ││Dash    ││Dash   │
                                    └───┬────┘└───┬────┘└───┬────┘
                                        │        │         │
              ┌─────────────────────────┴────────┴─────────┴───────┐
              │                                                     │
              ▼                                                     ▼
    ┌─────────────────────┐                           ┌─────────────────────┐
    │ Student Actions:    │                           │ Recruiter Actions:  │
    │ • Update Profile    │                           │ • Post Jobs         │
    │ • Browse Jobs       │                           │ • View Applications │
    │ • Apply for Job     │                           │ • Schedule Interview│
    │ • Track Application │                           │ • Select Candidates │
    └─────────────────────┘                           └─────────────────────┘
              │                                                     │
              │     ┌─────────────────────┐                        │
              │     │ Admin Actions:      │                        │
              │     │ • Approve Users     │                        │
              │     │ • Verify Recruiters │                        │
              │     │ • Manage Jobs       │                        │
              │     │ • Record Placements │                        │
              │     └─────────────────────┘                        │
              │                 │                                  │
              └─────────────────┴──────────────────────────────────┘
                                │
                                ▼
                         ┌─────────────┐
                         │   LOGOUT    │
                         └──────┬──────┘
                                │
                                ▼
                         ┌─────────────┐
                         │    END      │
                         └─────────────┘
```

### 5.2 Process Flow Chart: Job Application Process

```
                    ┌─────────────────┐
                    │ Student Views   │
                    │ Job Details     │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Is Student      │
                    │ Approved?       │
                    └────────┬────────┘
                             │
               No ◄──────────┼──────────► Yes
               │             │             │
               ▼             │             ▼
        ┌────────────┐       │     ┌─────────────────┐
        │ Show Error:│       │     │ Is Deadline     │
        │ Account    │       │     │ Passed?         │
        │ Pending    │       │     └────────┬────────┘
        └────────────┘       │              │
                             │    Yes ◄─────┼─────► No
                             │     │        │        │
                             │     ▼        │        ▼
                             │┌────────────┐│ ┌─────────────────┐
                             ││ Show Error:││ │ Meets CGPA      │
                             ││ Deadline   ││ │ Requirement?    │
                             ││ Passed     ││ └────────┬────────┘
                             │└────────────┘│          │
                             │              │ No ◄─────┼─────► Yes
                             │              │  │       │        │
                             │              │  ▼       │        ▼
                             │              │┌────────┐│ ┌─────────────┐
                             │              ││Show    ││ │ Already     │
                             │              ││CGPA Err││ │ Applied?    │
                             │              │└────────┘│ └──────┬──────┘
                             │              │          │        │
                             │              │    Yes ◄─┼────────┼─► No
                             │              │     │    │        │    │
                             │              │     ▼    │        │    ▼
                             │              │┌────────┐│        │┌────────────┐
                             │              ││Already ││        ││ Create     │
                             │              ││Applied ││        ││ Application│
                             │              │└────────┘│        │└─────┬──────┘
                             │              │          │        │      │
                             │              │          │        │      ▼
                             │              │          │        │┌────────────┐
                             │              │          │        ││ Set Status:│
                             │              │          │        ││ "Applied"  │
                             │              │          │        │└─────┬──────┘
                             │              │          │        │      │
                             │              │          │        │      ▼
                             │              │          │        │┌────────────┐
                             │              │          │        ││ Send       │
                             │              │          │        ││ Notification│
                             │              │          │        │└─────┬──────┘
                             │              │          │        │      │
                             │              │          │        │      ▼
                             │              │          │        │┌────────────┐
                             │              │          │        ││ Show       │
                             │              │          │        ││ Success    │
                             │              │          │        │└────────────┘
                             │              │          │        │
                             └──────────────┴──────────┴────────┘
                                            │
                                            ▼
                                     ┌─────────────┐
                                     │    END      │
                                     └─────────────┘
```

### 5.3 Process Flow Chart: Placement Recording

```
                    ┌─────────────────┐
                    │ Admin Receives  │
                    │ Selection Info  │
                    └────────┬────────┘
                             │
                             ▼
                    ┌─────────────────┐
                    │ Application     │
                    │ Status =        │
                    │ "Selected"?     │
                    └────────┬────────┘
                             │
               No ◄──────────┼──────────► Yes
               │             │             │
               ▼             │             ▼
        ┌────────────┐       │     ┌─────────────────┐
        │ Manual     │       │     │ Fetch Student   │
        │ Entry?     │       │     │ & Job Details   │
        └──────┬─────┘       │     └────────┬────────┘
               │             │              │
     No ◄──────┼──────► Yes  │              │
      │        │        │    │              │
      ▼        │        └────┼──────────────┘
   ┌──────┐    │             │
   │ END  │    │             ▼
   └──────┘    │     ┌─────────────────┐
               │     │ Enter Placement │
               │     │ Details         │
               │     └────────┬────────┘
               │              │
               │              ▼
               │     ┌─────────────────┐
               │     │ Validate        │
               │     │ Required Fields │
               │     └────────┬────────┘
               │              │
               │    Invalid ◄─┼─► Valid
               │       │      │     │
               │       ▼      │     ▼
               │ ┌──────────┐ │ ┌─────────────────┐
               │ │Show Error│ │ │ Create          │
               │ │Message   │ │ │ Placement Record│
               │ └────┬─────┘ │ └────────┬────────┘
               │      │       │          │
               │      └───────┘          ▼
               │                 ┌─────────────────┐
               │                 │ Mark as         │
               │                 │ Featured?       │
               │                 └────────┬────────┘
               │                          │
               │                 Yes ◄────┼────► No
               │                  │       │       │
               │                  ▼       │       ▼
               │           ┌──────────┐   │  ┌──────────┐
               │           │Set       │   │  │Keep      │
               │           │Featured  │   │  │Featured  │
               │           │= true    │   │  │= false   │
               │           └────┬─────┘   │  └────┬─────┘
               │                │         │       │
               │                └─────────┴───────┘
               │                          │
               │                          ▼
               │                 ┌─────────────────┐
               │                 │ Save to         │
               │                 │ Database        │
               │                 └────────┬────────┘
               │                          │
               │                          ▼
               │                 ┌─────────────────┐
               │                 │ Send            │
               │                 │ Congratulations │
               │                 │ Notification    │
               │                 └────────┬────────┘
               │                          │
               │                          ▼
               │                 ┌─────────────────┐
               │                 │ Update Public   │
               │                 │ Gallery         │
               │                 └────────┬────────┘
               │                          │
               │                          ▼
               │                 ┌─────────────────┐
               │                 │ Show Success    │
               │                 │ Message         │
               │                 └────────┬────────┘
               │                          │
               └──────────────────────────┘
                                │
                                ▼
                         ┌─────────────┐
                         │    END      │
                         └─────────────┘
```

---

## SUMMARY

This System Design document covers the following components as per the Phase II requirements:

| Component | Description | Marks |
|-----------|-------------|-------|
| **Coding Standards** | Variable, Function, and Comment naming conventions | 2 |
| **ERD** | 8 entities with One-to-One, One-to-Many, Many-to-Many relationships | 3 |
| **DFD** | Level 0 (Context) and Level 1 diagrams | 3 |
| **Flowcharts** | System Flow Chart + 2 Process Flow Charts | 2 |
| **Total** | | **10** |

---

**Prepared for:**  
R.C. Patel Educational Trust's  
Institute of Management Research and Development, Shirpur  
TYBCA Div-A Project Development 2025-26

**Guide:** Mr. Rahul Chaudhari
