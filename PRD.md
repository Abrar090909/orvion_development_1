# Product Requirements Document (PRD) - Orvion Studio & Manager

## 1. Introduction/Overview

Orvion Studio & Manager is a web-based platform designed to facilitate project collaboration between clients and freelancers. It serves as a central hub where clients can post projects and manage assignments, while freelancers can view available projects, manage their assigned tasks, track payments, and maintain their profiles. The platform supports secure authentication, project management, and payment processing via Razorpay integration.

## 2. Goals

*   Provide a seamless and intuitive experience for clients and freelancers to manage projects and personal information.
*   Enable efficient project assignment, status tracking, and payment management.
*   Streamline communication and task assignment between clients and freelancers.
*   Ensure secure authentication and authorization for different user roles (client/freelancer).

## 3. Target Audience

*   **Clients:** Individuals or businesses who post projects, assign freelancers, and manage project lifecycles.
*   **Freelancers:** Individuals who register, view available projects, manage assigned tasks, track payment statuses, and update profiles.

## 4. Key Features

### 4.1. User Authentication

*   **Registration (Sign Up):** Allow new users (clients or freelancers) to create an account with name, email, password, and role selection.
*   **Login (Sign In):** Enable registered users to access their accounts using email and password.
*   **Logout:** Securely terminate a user's session.
*   **Profile Retrieval:** Users can retrieve their profile information via authenticated requests.

### 4.2. Client Features

*   **Dashboard:** A personalized overview including project summaries, assigned freelancers, and quick actions.
*   **Project Management:**
    *   Create new projects with title, description, budget (min/max/fixed), and deadline.
    *   View all projects created by the client.
    *   Update project status (open, in-progress, completed, cancelled).
    *   Assign freelancers to projects.
*   **User Management:** View and manage assigned freelancers (though primarily handled via project assignment).

### 4.3. Freelancer Features

*   **Dashboard:** Overview of assigned projects, available opportunities, and payment history.
*   **Available Projects:** View a list of open projects posted by clients.
*   **My Projects:** View projects assigned to the freelancer, including status and details.
*   **Profile Management:** View and update personal information (name, email, role).
*   **Payments:** View payment history and status for completed projects.

### 4.4. Payment Management

*   **Payment Processing:** Integration with Razorpay for secure payment handling.
*   **Payment Status Tracking:** Track payments with statuses (pending, completed, failed).
*   **Release Payments:** Clients can release payments to freelancers upon project completion.
*   **Payment History:** Users can view their payment records.

### 4.5. Administrative Features (Future/Extended)

*   **Admin Dashboard:** Centralized overview for platform administrators.
*   **Manage Users:** View, update, or manage all user accounts.
*   **Manage Projects:** Full CRUD operations on projects, including assignment and status updates.
*   **Payment Oversight:** Monitor and update payment statuses.

## 5. Technical Overview (High-Level)

*   **Frontend:** React.js for building a dynamic and responsive user interface.
*   **Backend:** Node.js with Express.js for building robust RESTful APIs.
*   **Database:** MongoDB for flexible and scalable data storage.
*   **Authentication:** JSON Web Tokens (JWT) for secure, cookie-based authentication.
*   **Styling:** CSS modules and potentially a CSS framework for consistent styling.

## 8. User Flows (Simple Examples)

### 8.1. User Registration Flow

1.  User navigates to the Sign Up page.
2.  User enters name, email, password, and selects role (client/freelancer), then submits.
3.  System validates input, creates a new user account in MongoDB, and redirects to the Login page.

### 8.2. User Login Flow

1.  User navigates to the Login page.
2.  User enters email and password, then submits.
3.  System authenticates via /api/user/login, sets JWT cookie, and redirects to Dashboard based on role.

### 8.3. Client Project Creation Flow

1.  Client logs in and navigates to Dashboard or Project Creation page.
2.  Client fills in project details (title, description, budget, deadline) and submits.
3.  System creates project via /api/projects/create, associates with client's user ID, and displays success.

### 8.4. Freelancer Project Assignment Flow

1.  Client views available freelancers or selects from list.
2.  Client assigns freelancer to project via /api/projects/assign/:id.
3.  System updates project.assignedTo, changes status to "in-progress", and notifies freelancer.

### 8.5. Payment Release Flow

1.  Client completes project and navigates to payment section.
2.  Client initiates payment release via /api/payments/release/:paymentId.
3.  System updates payment status to "completed" and processes via Razorpay.

## 9. Frontend-Backend Integration

*   **API Communication:** Frontend uses fetch API with credentials for authenticated requests.
*   **State Management:** React components manage local state; AuthContext handles user authentication state.
*   **Error Handling:** API responses include error messages for user feedback.
*   **Data Consistency:** Frontend forms and displays align with backend model attributes (e.g., budget object, status enums).
*   **Role-Based UI:** Components conditionally render based on user role (client/freelancer).
*   **Real-time Updates:** Components fetch data on mount and after actions to reflect backend changes.

## 10. Security and Authentication

*   **JWT Authentication:** Tokens stored in HTTP-only cookies for security.
*   **Password Hashing:** User passwords are hashed before storage.
*   **Route Protection:** Middleware checks authentication for protected endpoints.
*   **CORS Configuration:** Backend configured for cross-origin requests from frontend.
*   **Input Validation:** Backend validates user inputs to prevent malicious data.

## 7. Future Considerations (Brief)

*   **Role-Based Access Control (RBAC):** More granular permissions for different admin levels or vendor tiers.
*   **Communication Features:** In-app messaging or comment sections for project collaboration.
*   **Reporting & Analytics:** Generate reports on project status, vendor performance, and payment trends.
*   **Payment Gateway Integration:** Direct integration with payment processors for automated payments.
*   **Advanced Project Management:** Features like task breakdowns, deadlines, and progress tracking within projects.
