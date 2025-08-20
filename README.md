# Exam Attendance Tracker

A streamlined system designed to efficiently manage and submit daily examination attendance records.

## Features

- **Modern UI**: Clean, responsive interface with smooth animations and transitions
- **Dynamic Form**: Add/remove attendance records as needed
- **Data Validation**: Real-time validation ensures data integrity
- **Google Sheets Integration**: Seamlessly saves data to Google Sheets
- **Mobile Responsive**: Works perfectly on all device sizes
- **Loading States**: Visual feedback during data operations
- **Error Handling**: Clear error messages for troubleshooting

## Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **UI Framework**: Bootstrap 5.3.3
- **Icons**: Font Awesome 6.5.2
- **Backend**: Google Apps Script
- **Database**: Google Sheets

## File Structure

```
/
├── Index.html          # Main application interface
├── Code.gs             # Google Apps Script backend
└── README.md           # Project documentation
```

## Setup Instructions

### Prerequisites

1. Google Account
2. Google Drive access
3. Google Sheets access

### Installation

1. **Create a New Google Sheet**
   - Open Google Sheets and create a new spreadsheet
   - Create two sheets named "Response" and "Utility"

2. **Configure Utility Sheet**
   - In the "Utility" sheet, add the following data:
     - Column A: Days of the week (Monday, Tuesday, etc.)
     - Column B: Branch names (Dhanmondi, Uttara, etc.)
     - Column C: Course levels (Senior, Junior, etc.)

3. **Deploy Google Apps Script**
   - Open the Apps Script editor (Script editor)
   - Replace the existing code with the content from `Code.gs`
   - Save the project

4. **Deploy as Web App**
   - Click "Deploy" > "New deployment"
   - Choose "Web app" as the deployment type
   - Set execution permissions to "Execute as: Me" and "Who has access: Anyone"
   - Click "Deploy"

5. **Get Web App URL**
   - Copy the web app URL from the deployment dialog
   - This URL will be used to access your application

6. **Configure Frontend**
   - Open `Index.html` in a text editor
   - The application is designed to work with the deployed web app URL
   - No additional configuration is needed for the frontend

## Usage

1. **Access the Application**
   - Open the web app URL in your browser
   - The application will load with the current date

2. **Fill in Attendance Details**
   - Select the date, day, and branch from dropdown menus
   - Enter course level, batch number, and level
   - Input total number of students
   - Record present and absent students (sick, academic, other)

3. **Add/Remove Records**
   - Use the "+" button to add more attendance records
   - Use the "-" button to remove records (except the first one)

4. **Submit Data**
   - Click "Submit" to save all records to Google Sheets
   - A success message will appear upon successful submission
   - The form will reset automatically after submission

5. **Reset Form**
   - Click "Reset Form" to clear all entered data
   - This will remove all added rows and reset the form to its initial state

## Data Structure

### Google Sheets

#### Response Sheet
Stores all submitted attendance records with the following columns:
- Date
- Day
- Branch
- Course
- Batch
- Level
- Total Students
- Present Students
- Sick Absent
- Academic Absent
- Other Absent
- Total Absent
- Teacher's Name

#### Utility Sheet
Contains dropdown options for the form:
- Days of the week
- Branch names
- Course levels

## Customization

### Styling
- The application uses Bootstrap 5.3.3 for responsive design
- Custom CSS is added in the `<style>` section of `Index.html`
- Colors, fonts, and spacing can be modified there

### Functionality
- Form validation rules can be adjusted in the JavaScript section
- Google Sheets integration can be modified in `Code.gs`
- Dropdown options can be updated in the Utility Sheet

## Troubleshooting

### Common Issues

1. **Data Not Saving**
   - Check Google Sheets permissions
   - Verify sheet names match exactly ("Response" and "Utility")
   - Ensure web app deployment settings are correct

2. **Dropdown Options Not Loading**
   - Verify the Utility sheet has data in columns A, B, and C
   - Check for any typos in sheet names
   - Ensure the web app has access to the spreadsheet

3. **Form Validation Errors**
   - Ensure all required fields are filled
   - Check that total students equals present + absent
   - Verify numeric fields contain valid numbers

### Debug Mode

When running outside of Google Apps Script (for testing), the application will:
- Show mock data in dropdowns
- Display an informational message
- Allow form interaction without actual data submission

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Contributing

This project was developed by Md. Bashir Ahmed, Former Officer – IT, on behalf of the Examination Department, ALOHA Bangladesh.

## Contact

For questions or feedback:
- Email: babashir8811@gmail.com
- WhatsApp: https://wa.me/81793761605
- GitHub: https://github.com/bashir-CSE
- LinkedIn: https://www.linkedin.com/in/bashir-6923131b0/

## License

This project is for internal use within ALOHA Bangladesh.
