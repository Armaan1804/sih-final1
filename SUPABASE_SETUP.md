# Supabase Setup Instructions

## Tables Created

### 1. Contact Form Table (`contact_submissions`)
Stores data from the contact us form with the following fields:
- `id` - Primary key (auto-increment)
- `first_name` - User's first name (required)
- `last_name` - User's last name (optional)
- `email` - User's email address (required)
- `phone` - User's phone number (optional)
- `inquiry_type` - Type of inquiry selected from dropdown
- `message` - User's message (required)
- `created_at` - Timestamp when form was submitted

### 2. Application Form Table (`applications`)
Stores data from the internship application form with the following fields:
- `id` - Primary key (auto-increment)
- `full_name` - Applicant's full name (required)
- `email` - Applicant's email (required)
- `phone_number` - Applicant's phone number (required)
- `dob` - Date of birth (required)
- `highest_qualification` - Educational qualification
- `field_of_study` - Field of study
- `university_college` - University or college name
- `cgpa_percent` - CGPA or percentage
- `start_date` - Preferred start date
- `availability` - Availability status
- `internship_title` - Title of internship applied for
- `resume_url` - URL to uploaded resume file
- `academic_transcripts_url` - URL to uploaded transcripts
- `cover_letter_url` - URL to uploaded cover letter
- `created_at` - Timestamp when application was submitted

## Setup Instructions

1. **Go to your Supabase Dashboard**
   - Navigate to your project at https://supabase.com/dashboard

2. **Create Tables**
   - Go to the SQL Editor in your Supabase dashboard
   - Copy and paste the contents of `supabase-tables.sql`
   - Run the SQL commands to create tables and set up security policies

3. **Create Storage Bucket**
   - Go to Storage in your Supabase dashboard
   - Create a new bucket named `applications`
   - Make it public for file uploads

4. **Verify Setup**
   - Check that both tables are created in the Table Editor
   - Verify that the storage bucket exists
   - Test form submissions to ensure data is being saved

## File Structure

- `contact-form.js` - Handles contact form submissions
- `application.js` - Handles internship application submissions with file uploads
- `supabase-tables.sql` - SQL commands to create tables and policies
- `index.html` - Updated with proper form field IDs

## Features

- ✅ Contact form data saved to Supabase
- ✅ Application form data saved to Supabase
- ✅ File uploads for resume, transcripts, and cover letter
- ✅ Form validation and error handling
- ✅ Success notifications
- ✅ Row Level Security (RLS) enabled
- ✅ Public insert policies for form submissions
- ✅ Authenticated read policies for data access

## Testing

1. Fill out the contact form and submit
2. Check the `contact_submissions` table in Supabase
3. Fill out an internship application with file uploads
4. Check the `applications` table and `applications` storage bucket
5. Verify all data is properly saved