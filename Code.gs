// The ID of the Google Sheet this script is bound to.
const SPREADSHEET_ID = "1fX5DzaktNDUnFl6-upLWjKXmlhnffZPZ_g5VQzQUpf4";
// The names of the sheets we'll be working with.
const RESPONSE_SHEET = "Response";
const UTILITY_SHEET = "Utility";

/**
 * Serves the main HTML page of the web app.
 */


function getSpreadsheetId() {
  const SPREADSHEET_ID = SpreadsheetApp.getActiveSpreadsheet().getId();
  Logger.log('The ID of the active spreadsheet is: ' + SPREADSHEET_ID);
}

function doGet(e) {
  const template = HtmlService.createTemplateFromFile('Index');
  return template.evaluate()
    .setTitle('Exam Attendance Form')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1.0');
}

/**
 * A utility function to include HTML partials.
 */
function include(filename) {
  return HtmlService.createHtmlOutputFromFile(filename).getContent();
}

/**
 * Fetches data from the 'Utility' sheet.
 * 5. This function correctly fetches data. If it fails, the error will now be clearly shown on the frontend.
 */
function getDropdownOptions() {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(UTILITY_SHEET);
    if (!sheet) {
      throw new Error(`Sheet named "${UTILITY_SHEET}" was not found.`);
    }
    
    // Fetch all values and filter out empty rows in one go
    const days = sheet.getRange("A2:A").getValues().flat().filter(String);
    const branches = sheet.getRange("B2:B").getValues().flat().filter(String);
    const course = sheet.getRange("C2:C").getValues().flat().filter(String);

    return { days, branches, course };
  } catch (error) {
    console.error("Error in getDropdownOptions: ", error.message, error.stack);
    throw new Error(`Server Error: Could not get dropdown options. Details: ${error.message}`);
  }
}

/**
 * 4. Fix for Data Not Storing
 * This version includes extensive logging to diagnose why data is not being saved.
 * It now correctly handles the JSON string sent from the frontend.
 * @param {string} dataString - A JSON string representing an array of objects from the frontend.
 * @returns {string} A success message.
 */
function saveData(dataString) {
  // --- LOGGING: Start of function ---
  console.log("saveData function called.");
  console.log("Input dataString:", dataString);
  // --- LOGGING: End of initial input ---
  
  // Check if dataString is undefined or empty
  if (!dataString || dataString === undefined || dataString === "") {
    const errorMsg = "No data received from frontend.";
    console.error(errorMsg);
    throw new Error(errorMsg);
  }

  let dataRows;
  try {
    dataRows = JSON.parse(dataString);
  } catch (e) {
    const errorMsg = `Failed to parse JSON data. Error: ${e.message}`;
    console.error(errorMsg);
    throw new Error(errorMsg);
  }

  if (!dataRows || dataRows.length === 0) {
    console.log("saveData: No data to save.");
    return "No data to save.";
  }

  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(RESPONSE_SHEET);
    if (!sheet) {
      const errorMsg = `Sheet named "${RESPONSE_SHEET}" was not found.`;
      console.error(errorMsg);
      throw new Error(errorMsg);
    }
    console.log(`saveData: Found sheet "${RESPONSE_SHEET}". Last row before append: ${sheet.getLastRow()}`);
    
    // Instead of batch writing, append each row individually for better reliability.
    dataRows.forEach((row, index) => {
      // --- LOGGING: Before processing each row ---
      console.log(`--- Processing row ${index + 1} ---`);
      console.log("Raw row data:", JSON.stringify(row, null, 2));
      // --- LOGGING: End of row input ---
      
      // Handle date conversion more robustly
      let examDate = null;
      if (row.examDate) {
        try {
          // Try to parse the date directly
          examDate = new Date(row.examDate);
          // Check if the date is valid
          if (isNaN(examDate.getTime())) {
            console.warn(`Invalid date format for row ${index + 1}: ${row.examDate}`);
            examDate = new Date(); // Fallback to current date
          }
        } catch (e) {
          console.warn(`Error parsing date for row ${index + 1}: ${e.message}`);
          examDate = new Date(); // Fallback to current date
        }
      }

      const newRow = [
        examDate,
        row.examDay || "",
        row.branchName || "",
        row.course || "",
        row.batchNo || "",
        row.level || "",
        parseInt(row.totalStudents) || 0,
        parseInt(row.presentStudents) || 0,
        parseInt(row.absentSick) || 0,
        parseInt(row.absentAcademic) || 0,
        parseInt(row.absentOther) || 0,
        parseInt(row.totalAbsent) || 0,
        row.teacherName || ""
      ];
      
      // --- LOGGING: Before appending to sheet ---
      console.log("Formatted row to append:", JSON.stringify(newRow, null, 2));
      // --- LOGGING: End of row processing ---

      try {
        sheet.appendRow(newRow);
        console.log(`--- Successfully appended row ${index + 1}. New last row: ${sheet.getLastRow()} ---`);
      } catch (appendError) {
        console.error(`Error appending row ${index + 1}: ${appendError.message}`);
        throw new Error(`Failed to append row ${index + 1}: ${appendError.message}`);
      }
    });

    const successMsg = `Data saved successfully! Appended ${dataRows.length} rows.`;
    console.log(successMsg);
    return successMsg;
  } catch (error) {
    const errorMsg = `Server Error: Could not save data. Details: ${error.message}`;
    console.error(errorMsg);
    console.error(error.stack);
    throw new Error(errorMsg);
  }
}


function showFormLink() {
  const link = "https://script.google.com/macros/s/AKfycbwLLrlEVgw6_KpYnMIsyAv7_zEAK_PNBwm4LJIiojmmKTL8Idps2y5YWyFo59K7o9w/exec";
  SpreadsheetApp.getUi().alert('Here is the link:', link, SpreadsheetApp.getUi().ButtonSet.OK);
}

function onOpen() {
  SpreadsheetApp.getUi()
    .createMenu('Form Link') // This is the main menu item
    .addItem('Show Link', 'showFormLink') // This is the sub-menu item that will run the "showFormLink" function
    .addToUi();
}
