# Aviation Booking System

## Table of Contents
1. [Introduction](#introduction)
2. [Accessing the System](#accessing-the-system)
3. [Using the Google Form for Event Booking](#using-the-google-form-for-event-booking)
   - [Submitting a Booking Request](#submitting-a-booking-request)
   - [Modifying a Booking](#modifying-a-booking)
4. [Google Calendar Integration](#google-calendar-integration)
   - [Viewing Bookings on the Calendar](#viewing-bookings-on-the-calendar)
5. [Survey Integration](#survey-integration)
6. [Chatbot Functionality](#chatbot-functionality)
   - [Using Intents for Making Changes](#using-intents-for-making-changes)
7. [Editing and Managing Form Data](#editing-and-managing-form-data)
8. [Website Overview](#website-overview)
   - [HTML Structure](#html-structure)
   - [CSS Styling](#css-styling)
   - [JavaScript Functionality](#javascript-functionality)
9. [Firebase Hosting](#firebase-hosting)
10. [Automating Communication with Google Apps Script](#automating-communication-with-google-apps-script)
    - [How the Script Uses Form Questions](#how-the-script-uses-form-questions)
    - [Why This Is Helpful](#why-this-is-helpful)
11. [Recommendations for Future Teams](#recommendations-for-future-teams)
12. [Project Team](#project-team)

---

## 1. Introduction
Welcome to the **Aviation Booking System** for the College Park Aviation Museum. This system is designed to streamline event scheduling, manage visitor bookings efficiently, and enhance communication between your team and visitors. The system integrates:
- A Google Form for booking event requests.
- Google Calendar to track and manage bookings.
- Additional features, including automated email communication, surveys, and chatbot support.

---

## 2. Accessing the System

- **Google Form**: Access the booking form via the provided link. It collects all necessary event information.
- **Google Calendar**: Automatically synced with bookings submitted via the form, allowing seamless event management.

A test account for exploring the system is available on request.

---

## 3. Using the Google Form for Event Booking

### Submitting a Booking Request
1. Open the Google Form via the provided link.
2. Fill in the required fields:
   - **Preferred Event Date(s)**: Choose up to three preferred dates.
   - **Group Size**: Enter the number of attendees.
   - **Additional Details**: Include any special requests.
   - **Title I School Status**: Indicate "Yes" or "No" (for scholarship programs).
   - **Scholarship Interest**: Indicate your interest in a scholarship ("Yes" or "No").
   - **Do’s and Don’ts**: Review and select event requirements.
3. Submit the form. A confirmation email will be sent to your provided email address.

### Modifying a Booking
If you need to make changes:
- Re-submit the form with updated information (this will overwrite the previous entry), or
- Contact the admin team for direct assistance.

---

## 4. Google Calendar Integration

### Viewing Bookings on the Calendar
Approved bookings will appear automatically on the Google Calendar, including:
- **Event Name**
- **Group Size**
- **Date and Time**
- **Special Requests** (if any)

To view details:
1. Open Google Calendar.
2. Click on the event to view its specifics.

---

## 5. Survey Integration
A feedback survey will be sent to participants one day after their event. The survey helps gather input for improving future experiences.

- **How to Access the Survey**:
  - Check your email inbox for the survey link.
  - Complete and submit the survey with your feedback.

---

## 6. Chatbot Functionality
The system includes a chatbot to assist with frequently asked questions (FAQs) and booking-related queries. Features include:
- Answering general questions about events, bookings, and system functionality.
- Providing guidance on form submissions and calendar viewing.

### Using Intents for Making Changes
To update chatbot responses:
1. **Identify the Intent**: Find the relevant intent for the required change.
2. **Edit Training Phrases**: Add or modify user input phrases (e.g., "update my booking").
3. **Modify Responses**: Adjust the bot’s reply to match the new requirements.
4. **Save Changes**: Apply updates by saving the intent.

---

## 7. Editing and Managing Form Data
All form submissions are stored in a Google Sheet for easy review and editing. To manage data:
1. Open the Google Sheet linked to the form.
2. Review, update, or add submissions as needed.

---

## 8. Website Overview

### HTML Structure
- **Header**: Displays the museum name and navigation links.
- **Google Calendar Integration**: Embedded within an `<iframe>` tag for real-time updates.
- **Booking Form**: Redirects users to the Google Form.
- **Chatbot Integration**: Connected to Dialogflow API for interactive support.
- **FAQ Section**: Provides collapsible lists of common questions.

### CSS Styling
- **Header**: Custom fonts, colors, and alignment.
- **Calendar and Form**: Responsive layouts for all device types.
- **Chatbot Design**: Floating button with smooth animations.
- **FAQ Section**: Collapsible panels with hover effects.

### JavaScript Functionality
- Enables chatbot interactions.
- Handles FAQ toggle animations.
- Ensures seamless data validation and transitions.

---

## 9. Firebase Hosting
The website is hosted on Firebase for real-time updates and accessibility.

### Setup Process
1. **Create a Firebase Project**: Log in to Firebase and create a project.
2. **Install Firebase CLI**:
   ```bash
   npm install -g firebase-tools
   ```
3. **Initialize Hosting**:
   ```bash
   firebase login
   firebase init
   ```
   - Select "Hosting" during initialization.
   - Specify the public directory (e.g., "public").
4. **Deploy the Website**:
   ```bash
   firebase deploy
   ```
   - A unique hosting URL will be provided for the website.

--- 
  
## 10. Automating Communication with Google Apps Script

What Happens When a Form is Submitted?

- Confirmation Email: Sent immediately, including event details.
- Event Creation: Automatically adds the event to Google Calendar.
- Reminder Email: Scheduled for two weeks before the event (or immediately if closer).
- Survey Email: Sent one day after the event for feedback.

How the Script Uses Form Questions

Form Question: Event Name, Date of Event, Start/End Time, Description (Notes), Contact Email.	
Purpose: Title for the calendar event and emails, Schedules the event in the calendar, Sets exact event timing, Included in event details and emails, Sends confirmation, reminder, and survey emails.

Why This Is Helpful

- No Manual Work: Fully automated booking and communication process.
- Clear Communication: Users receive timely emails with relevant details.
- Calendar Updates: Prevents double bookings by updating the calendar instantly.
- Feedback Collection: Surveys improve the overall visitor experience.

--- 

## 11. Recommendations for Future Teams

To further improve the system:

- Chatbot Enhancements: Train the chatbot for better accuracy.
- Calendar Optimization: Add color-coding for event statuses (e.g., free, tentative, confirmed).
- Email Personalization: Use dynamic templates for customized communication.
- System Simplification: Streamline tools and processes to reduce complexity.
- Regular Updates: Re-deploy the website periodically to ensure smooth functionality.

---

## 12. Project Team

Built in Fall 2024 for the College Park Aviation Museum by:

- **Claude Willard** ([@claudewl](https://github.com/claudewl)) - Booking System Developer
- [@myemenshwaCode123](https://github.com/myemenshwaCode123)
- [@Evieslaps](https://github.com/Evieslaps)

Most commits were pushed from teammates' accounts, so the commit history doesn't show each member's individual contributions.

This README serves as a comprehensive guide for the Aviation Booking System. Feel free to modify it to reflect additional updates or changes in your repository!

