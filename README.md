# CampusConnect – College Student Portal

CampusConnect is a responsive college student portal developed using React.js. It provides students with a centralized platform to manage academic tasks, explore college events, read notices, and manage event registrations.

## Live Demo

[Visit CampusConnect](https://campusconnect-psi-seven.vercel.app/)

## Features

- **User Authentication:** Student registration and login.
- **Dashboard:** Overview of tasks, events, registrations, and notices.
- **Task Management:** Add, edit, delete, and complete tasks with High, Medium, and Low priorities.
- **Events:** Browse upcoming college events and register.
- **My Registrations:** View registered events and withdraw from events.
- **Notices:** View college announcements, search notices, and mark them as read.
- **Profile Management:** View profile details and update profile photos.
- **Protected Routes:** Restrict access to dashboard pages without login.
- **Persistent Storage:** Store user data using browser localStorage.
- **Responsive Design:** Accessible across desktop and mobile devices.
- **Custom 404 Page:** Display a custom page for invalid routes.

## Technologies Used

- React.js
- JavaScript (ES6)
- HTML5
- CSS3
- Bootstrap 5
- Traditional Redux
- React Router DOM
- localStorage
- Git and GitHub
- Vercel

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/Madhu-Varshini-Gurram/CampusConnect.git
   ```

2. Navigate to the project directory:

   ```bash
   cd CampusConnect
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
CampusConnect/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── redux/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Data Storage

This project uses browser localStorage to store user accounts, login information, tasks, event registrations, and read notices.

**Note:** This is a frontend-only project. Authentication and localStorage are implemented for demonstration purposes and are not intended for production security or cross-device data synchronization.

## Future Enhancements

- Backend integration.
- Database connectivity.
- Secure authentication.
- Real-time notifications.
- Admin dashboard for managing events and notices.

## Author

**Madhu Varshini Gurram**

- GitHub: [Madhu-Varshini-Gurram](https://github.com/Madhu-Varshini-Gurram)
- LinkedIn: [Madhu Varshini Gurram](https://linkedin.com/in/madhu-varshini-gurram)

---

*Developed as a frontend project to simplify college student activities and communication.*
