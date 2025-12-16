# AI-Powered Blog Platform Blueprint

## Overview

This document outlines the plan for building an AI-powered blog platform. The platform will feature a public-facing blog, a comprehensive admin panel for content management, user roles and permissions, and AI-powered features for content creation and moderation.

## Current Plan: Phase 2 - Admin Authentication & User Roles

This phase focuses on implementing an authentication system for administrators.

### Steps:

1.  **Update UI for Admin Login:**
    *   Modify `Navbar.jsx` to change the "Login" link to "Admin Login".
    *   Consider moving the link to a less prominent position, like a footer, in a later styling phase.
2.  **Build Login Component (`Login.jsx`):**
    *   Create a form with email and password fields.
    *   Implement sign-in logic using Firebase Authentication.
3.  **Implement Password Reset:**
    *   Add a "Forgot Password?" feature to the `Login.jsx` component.
4.  **Create `AdminDashboard.jsx`:**
    *   A new page that will serve as the central hub for admins.
    *   Add a "Logout" button.
5.  **Create `ProtectedRoute.jsx`:**
    *   A component to guard routes meant only for admins.
    *   It will check if a user is authenticated and has the 'admin' role in Firestore.
6.  **Update Routing (`App.tsx`):**
    *   Add a protected route for `/admin` that uses `ProtectedRoute.jsx` and `AdminDashboard.jsx`.
7.  **Set Up Firestore for User Roles:**
    *   Create a `users` collection where each document represents a user, and a `role` field specifies their permission level (e.g., 'admin').

## Completed Phases

### Phase 1: Scaffolding and Basic Setup

*   **`blueprint.md` created.**
*   **`react-router-dom` installed.**
*   **`Blog.jsx`, `Login.jsx`, `Home.jsx` pages created.**
*   **`Navbar.jsx` component created.**
*   **Routing configured in `App.jsx`.**
*   **Firebase project initialized and configured.**

## Future Phases

*   **Phase 3: Blog Post Management (Admin Panel):**
*   **Phase 4: Public Blog UI:**
*   **Phase 5: AI Integration (Genkit):**
*   **Phase 6: Styling & UI/UX:**
