# New Owner Setup Guide - Orvion Studio

Welcome! This guide will help you set up the project on your local machine, connecting to the codebase and the live Firebase project.

## Prerequisites

Before starting, ensure you have the following installed on your computer:

1.  **VS Code**: [Download Visual Studio Code](https://code.visualstudio.com/)
2.  **Node.js** (LTS Version): [Download Node.js](https://nodejs.org/)
3.  **Git**: [Download Git](https://git-scm.com/)

---

## Step 1: Get the Code (GitHub)

1.  Open **VS Code**.
2.  Open the integrated terminal (`Ctrl + ~` or Terminal > New Terminal).
3.  Navigate to the folder where you want to keep the project (e.g., `cd Documents`).
4.  Run the following command to clone the repository:

    ```bash
    git clone https://github.com/Abrar090909/orvion_studio_and_manager.git
    ```

5.  Open the cloned folder in VS Code:
    *   File > Open Folder... > Select `orvion_studio_and_manager`

---

## Step 2: Install Dependencies

1.  In the VS Code terminal, navigate to the `frontend` folder where the code lives:

    ```bash
    cd frontend
    ```

2.  Install all necessary libraries (this may take a few minutes):

    ```bash
    npm install
    ```

---

## Step 3: Firebase Access & Login

**Important**: You must have already accepted the Firebase project invitation sent to your email.

1.  **Install Firebase Tools** (if you haven't already):

    ```bash
    npm install -g firebase-tools
    ```

2.  **Login to Firebase**:

    ```bash
    firebase login
    ```

    *   A browser window will open.
    *   **Sign in with the email address that was invited to the project.**
    *   Click "Allow" to give the CLI access.

3.  **Verify Access**:
    Run this command to confirm you have access to the `orvion-client` project:

    ```bash
    firebase list
    ```
    *   You should see `orvion-client` in the list.

---

## Step 4: Run the App Locally

To test the application on your own computer before making changes live:

1.  Make sure you are in the `frontend` directory:
    ```bash
    cd frontend
    ```

2.  Start the development server:
    ```bash
    npm start
    ```

3.  Your browser should automatically open to [http://localhost:3000](http://localhost:3000). Any changes you make to the code will instantly update here.

---

## Step 5: Deploy to Live Site

When you are happy with your changes and want to publish them to the world:

1.  **Build the Project**:
    This creates an optimized version of your code for production.

    ```bash
    npm run build
    ```

2.  **Deploy to Firebase**:
    This sends your built files to the live server.

    ```bash
    firebase deploy --only hosting
    ```

3.  Once the process finishes, it will give you the live URL (e.g., `https://orvion-client.web.app`).

---

## Summary of Common Commands

| Goal | Command (run inside `frontend` folder) |
| :--- | :--- |
| **Start Local Server** | `npm start` |
| **Build for Production** | `npm run build` |
| **Deploy to Live Site** | `firebase deploy --only hosting` |
| **Login to Firebase** | `firebase login` |
