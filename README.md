User Documentation for Aviation Booking System

Table of Contents: 

- Introduction
- Accessing the System
- Using the Google Form for Event Booking
- Submitting a Booking Request
- Modifying a Booking
- Google Calendar Integration
- Viewing Bookings on the Calendar
- Survey Integration
- Chatbot Functionality
- Editing and Managing Form Data 
- Website Overview
- Firebase Hosting
- Apps Script  
- For Future Teams

Aviation museum test account: 
Username: available on request
Password: available on request

1. Introduction
Welcome to the Scheduling System for the museum. This documentation will guide you through the process of using the system, which is designed to streamline event scheduling and ensure smooth communication between your team and visitors. It includes a Google Form for users to submit event requests, and it automatically integrates with your Google Calendar to keep track of bookings.

2. Accessing the System
To access the scheduling system:
Google Form: You can access the booking form via the provided link. This form collects all necessary information for event bookings.
Google Calendar: Your calendar is integrated with the system. All bookings made via the form will automatically appear on the calendar. You can view and manage these events directly in Google Calendar.
You will be given access to a test account to explore the system and familiarize yourself with the process.
3. Using the Google Form for Event Booking
Submitting a Booking Request
Open the Booking Form via the provided link.
Fill in the required fields:
Preferred Event Date(s): Select your top three preferred dates for the event.
Group Size: Enter the number of attendees for the event.
Additional Details: Include any special requests or details.
Title I School Status: Select Yes/No to indicate if you are from a Title I school (as per the scholarship program).
Field of First Scholarship: Indicate your interest in the scholarship (Yes/No).
Do’s and Don’ts: Review and select the relevant dropdown options for event requirements.
Submit the Form: Once all fields are filled, click the Submit button. A confirmation email will be sent to your Gmail account.
Modifying a Booking
If you need to modify a booking, simply:
Re-submit the form with the updated information (this will overwrite the previous entry).
Alternatively, contact the admin team directly for assistance with making changes to the event.

4. Google Calendar Integration
Viewing Bookings on the Calendar
All approved event bookings will automatically appear on the Google Calendar. Each booking will include:
Event name
Group size
Date and time
Special requests (if any)
To check event details:
Open the Google Calendar.
Click on the event to view detailed information, including the date, time, group size, and special notes.

5. Survey Integration
An automated survey will be sent one day after the event to all participants for feedback. This feedback is collected via a Google Form and will help improve future events.
To access the survey:
Check your inbox for an email containing the survey link.
Complete the survey with your feedback about the event experience.
Submit the completed survey.

6. Chatbot Functionality
The FAQ Chatbot is integrated into the system to provide quick and accessible information. Users can:
Ask general questions about booking processes, events, and available services.
Get assistance with form submissions, calendar viewing, and troubleshooting common issues.
Type questions into the chat window, and the bot will respond with relevant answers sourced from the knowledge base.
The chatbot is designed for ease of use, offering immediate support for common queries and tasks.

How to Use Intents for Making Changes
An intent in Dialogflow represents a specific action or request made by the user. To make changes, follow these steps:
Identify the Intent: Locate the relevant intent based on the change needed (e.g., booking details, form submission).
Edit Training Phrases: Add, remove, or update phrases the bot should recognize to trigger the intent (e.g., "change my booking" or "update my event").
Modify Responses: Adjust the bot’s responses for the new requirements, providing the correct instructions or actions.
Save Changes: Once updates are complete, click Save to apply changes.
Users can update intents for specific actions, ensuring the bot responds appropriately to different scenarios.

7. Editing and Managing Form Data
Once a form is submitted, all the data is stored in Google Sheets for easy access and management. If you need to review or update submitted data:
Open the Google Sheets link 
Review the list of submissions and modify any entries if needed.
Add new submissions manually or via the form.


8. Website Overview
The website serves as the central interface for visitors and staff to access the event scheduling system. Below is a detailed breakdown of its components:
HTML Structure
The HTML forms the backbone of the website, linking all the integrated features:
Header: Displays the museum’s name and navigation links.
Google Calendar Integration: Embedded within an <iframe> tag to display the live calendar.
Booking Form: Accessible via a button that redirects users to the Google Form.
Chatbot Integration: Linked to Dialogflow API for real-time interactions.
FAQ Section: A collapsible list of frequently asked questions and their answers.
Do’s and Don’ts Section: Provides clear guidelines for event participants.
CSS Styling
Custom CSS enhances the visual presentation:
Header Styling: Defines fonts, colors, and alignment for the header and navigation links.
Calendar and Form Layout: Ensures the calendar and form are responsive and fit well across devices.
Chatbot Design: Styled as a floating button at the bottom-right corner of the page with smooth animations for opening and closing.
FAQ Section: Uses collapsible panels with hover effects for better user interaction.
Do’s and Don’ts Section: Styled with icons and color-coded text for better readability.
JavaScript Functionality
The JavaScript handles dynamic behaviors:
Chatbot Functionalities: Enables users to interact with the chatbot, including sending queries and receiving automated responses.
FAQ Toggle: Uses JavaScript to expand or collapse FAQ sections when clicked.
Calendar and Form Submission Events: Ensures seamless transitions and data validation when interacting with the calendar or redirecting to the form.

9. Firebase Hosting
Firebase Hosting was used to deploy the website, ensuring it is accessible online. Below is an overview of the setup process:
Firebase Account Setup:
Log in to Firebase using a Google account.
Create a new project for the Aviation Booking System.
Install Firebase CLI:
On your computer, install the Firebase CLI by running the following command in the terminal:
“ npm install -g firebase-tools ”
Initialize Firebase Hosting:
Navigate to the project directory containing your website files (HTML, CSS, JS).
Run:
“ firebase login ”
“ firebase init ”
During initialization:
Select "Hosting" as the feature to set up.
Choose the project created in Firebase.
Specify the public directory (e.g., "public").
Configure as a single-page app (if applicable).
Deploy the Website:
Once setup is complete, deploy the website using:
“ firebase deploy ”
Firebase will provide a unique hosting URL where the site is accessible.
Link HTML Files:
Ensure your HTML, CSS, and JS files are placed in the public directory specified during setup.
Any updates to the files require re-deploying via the terminal using “ firebase deploy ”.
Firebase Hosting provides a secure and scalable solution, making it ideal for the Aviation Booking System. The website updates in real-time as changes are made and deployed.


10. Automating Communication with Google Apps Script
To make scheduling and communication seamless, we implemented a script that automatically processes Google Form submissions. Here’s how it works:
What Happens When Someone Submits the Form?
Confirmation Email Sent Immediately
After someone submits the form, they receive an email confirming their booking.
The email includes details like the event name, date, and any notes they added.
Event Created in Google Calendar
The script takes the form responses (event name, date, and time) and creates a new event in Google Calendar.
This ensures the date is marked as booked right away.
Reminder Email Scheduled
If the event is more than two weeks away, the script schedules a reminder email to be sent 14 days before the event.
If the event is sooner, the reminder is sent immediately.
Survey Email Scheduled After the Event
One day after the event, the script sends a survey email to ask for feedback.
The survey helps the museum gather input for improving future visits.






2. How the Script Uses Form Questions

Google Form Question
What It’s Used For
Event Name
Becomes the title of the calendar event and is included in emails.
Date of Event
Used to schedule the calendar event and emails.
Start Time and End Time
Sets the exact event timing in Google Calendar.
Description (Optional Notes)
Added to the event details and included in the confirmation email.
Contact Email
Used to send confirmation, reminder, and survey emails.


3. Why This Is Helpful
No Manual Work: Everything happens automatically after the form is submitted.
Clear Communication: Participants get all the details they need, including reminders.
Calendar Updates: Ensures the date is blocked in Google Calendar to avoid double bookings.
Feedback Collection: The follow-up survey helps improve the museum experience.

11. Recommendations for Future Teams
To enhance the system further:
Chatbot Enhancements: Train a small language model or integrate AI tools to improve chatbot accuracy and usability.
Calendar Optimization: Explore advanced features such as color-coding events by status (e.g., free, tentative, confirmed).
Email Personalization: Add dynamic templates to tailor email content based on user preferences or event type.
System Simplification: Consider consolidating tools to reduce complexity and streamline maintenance.
Re-deploy Website: Regularly update and re-deploy the Firebase-hosted site to ensure all features function correctly.


This guide covers all the key functionalities of the scheduling system, provides step-by-step instructions for using it, and anticipates any common issues Kim or her team might face. Feel free to adjust it according to any specific nuances or additional features in your system.


Aviation Booking System

Table of Contents

Introduction

Accessing the System

Using the Google Form for Event Booking

Submitting a Booking Request

Modifying a Booking

Google Calendar Integration

Viewing Bookings on the Calendar

Survey Integration

Chatbot Functionality

Using Intents for Making Changes

Editing and Managing Form Data

Website Overview

HTML Structure

CSS Styling

JavaScript Functionality

Firebase Hosting

Automating Communication with Google Apps Script

How the Script Uses Form Questions

Why This Is Helpful

Recommendations for Future Teams

1. Introduction

Welcome to the Aviation Booking System for the College Park Aviation Museum. This system is designed to streamline event scheduling, manage visitor bookings efficiently, and enhance communication between your team and visitors. The system integrates:

A Google Form for booking event requests.

Google Calendar to track and manage bookings.

Additional features, including automated email communication, surveys, and chatbot support.

2. Accessing the System

Google Form: Access the booking form via the provided link. It collects all necessary event information.

Google Calendar: Automatically synced with bookings submitted via the form, allowing seamless event management.

Use the following test account for exploring the system:

Username: available on request

Password: available on request

3. Using the Google Form for Event Booking

Submitting a Booking Request

Open the Google Form via the provided link.

Fill in the required fields:

Preferred Event Date(s): Choose up to three preferred dates.

Group Size: Enter the number of attendees.

Additional Details: Include any special requests.

Title I School Status: Indicate "Yes" or "No" (for scholarship programs).

Scholarship Interest: Indicate your interest in a scholarship ("Yes" or "No").

Do’s and Don’ts: Review and select event requirements.

Submit the form. A confirmation email will be sent to your provided email address.

Modifying a Booking

If you need to make changes:

Re-submit the form with updated information (this will overwrite the previous entry), or

Contact the admin team for direct assistance.

4. Google Calendar Integration

Viewing Bookings on the Calendar

Approved bookings will appear automatically on the Google Calendar, including:

Event Name

Group Size

Date and Time

Special Requests (if any)

To view details:

Open Google Calendar.

Click on the event to view its specifics.

5. Survey Integration

A feedback survey will be sent to participants one day after their event. The survey helps gather input for improving future experiences.

How to Access the Survey:

Check your email inbox for the survey link.

Complete and submit the survey with your feedback.

6. Chatbot Functionality

The system includes a chatbot to assist with frequently asked questions (FAQs) and booking-related queries. Features include:

Answering general questions about events, bookings, and system functionality.

Providing guidance on form submissions and calendar viewing.

Using Intents for Making Changes

To update chatbot responses:

Identify the Intent: Find the relevant intent for the required change.

Edit Training Phrases: Add or modify user input phrases (e.g., "update my booking").

Modify Responses: Adjust the bot’s reply to match the new requirements.

Save Changes: Apply updates by saving the intent.

7. Editing and Managing Form Data

All form submissions are stored in a Google Sheet for easy review and editing. To manage data:

Open the Google Sheet linked to the form.

Review, update, or add submissions as needed.

8. Website Overview

HTML Structure

Header: Displays the museum name and navigation links.

Google Calendar Integration: Embedded within an <iframe> tag for real-time updates.

Booking Form: Redirects users to the Google Form.

Chatbot Integration: Connected to Dialogflow API for interactive support.

FAQ Section: Provides collapsible lists of common questions.

CSS Styling

Header: Custom fonts, colors, and alignment.

Calendar and Form: Responsive layouts for all device types.

Chatbot Design: Floating button with smooth animations.

FAQ Section: Collapsible panels with hover effects.

JavaScript Functionality

Enables chatbot interactions.

Handles FAQ toggle animations.

Ensures seamless data validation and transitions.

9. Firebase Hosting

The website is hosted on Firebase for real-time updates and accessibility.

Setup Process

Create a Firebase Project: Log in to Firebase and create a project.

Install Firebase CLI:

npm install -g firebase-tools

Initialize Hosting:

firebase login
firebase init

Select "Hosting" during initialization.

Specify the public directory (e.g., "public").

Deploy the Website:

firebase deploy

A unique hosting URL will be provided for the website.

10. Automating Communication with Google Apps Script

What Happens When a Form is Submitted?

Confirmation Email: Sent immediately, including event details.

Event Creation: Automatically adds the event to Google Calendar.

Reminder Email: Scheduled for two weeks before the event (or immediately if closer).

Survey Email: Sent one day after the event for feedback.

How the Script Uses Form Questions

Form Question

Purpose

Event Name

Title for the calendar event and emails.

Date of Event

Schedules the event in the calendar.

Start/End Time

Sets exact event timing.

Description (Notes)

Included in event details and emails.

Contact Email

Sends confirmation, reminder, and survey emails.

Why This Is Helpful

No Manual Work: Fully automated booking and communication process.

Clear Communication: Users receive timely emails with relevant details.

Calendar Updates: Prevents double bookings by updating the calendar instantly.

Feedback Collection: Surveys improve the overall visitor experience.

11. Recommendations for Future Teams

To further improve the system:

Chatbot Enhancements: Train the chatbot for better accuracy.

Calendar Optimization: Add color-coding for event statuses (e.g., free, tentative, confirmed).

Email Personalization: Use dynamic templates for customized communication.

System Simplification: Streamline tools and processes to reduce complexity.

Regular Updates: Re-deploy the website periodically to ensure smooth functionality.

This README serves as a comprehensive guide for the Aviation Booking System. Feel free to modify it to reflect additional updates or changes in your repository!

