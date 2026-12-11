# JOBIFY — Remote Job Portal

JOBIFY is a responsive React-based job portal that helps users discover remote job opportunities, explore job details, save interesting jobs, and manage their applications in one place.

## Features

- **User Authentication:** Register, log in, and log out using a demo authentication system.
- **Browse Jobs:** Explore remote job opportunities from the Remotive API.
- **Search and Filter:** Search jobs by title or company and filter by category and location.
- **Job Details:** View descriptions, required skills, salary information, and original job postings.
- **Save Jobs:** Bookmark jobs and access them later.
- **Apply for Jobs:** Submit applications with personal and contact details.
- **My Applications:** View submitted applications and their status.
- **Dashboard:** Track saved jobs and submitted applications.
- **Profile Management:** Edit and save personal information.
- **Responsive Design:** Optimized for desktop and mobile screens.

## Technologies Used

- React
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Axios
- Lucide React
- Browser Local Storage
- Remotive Jobs API

## API Integration

JOBIFY uses the Remotive public API to retrieve remote job listings.

API endpoint:

https://remotive.com/api/remote-jobs

Original job postings are linked from the job details page.

## Getting Started

### Prerequisites

- Node.js
- npm
- A code editor such as Visual Studio Code

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/Ashik2212/Jobify.git
   ```

2. Navigate to the project folder:

   ```bash
   cd Jobify
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Project Structure

```text
Jobify/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── README.md
```

## Note

This is a frontend demonstration project. Authentication, saved jobs, profile details, and applications use browser Local Storage. They are not connected to a production backend.

## Author

Developed as a React frontend project.