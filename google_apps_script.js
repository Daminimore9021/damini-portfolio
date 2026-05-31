/**
 * ─── GOOGLE APPS SCRIPT DATABASE ENDPOINT FOR DAMINI PORTFOLIO ───
 * 
 * Instructions:
 * 1. Go to Google Drive and create a new Google Sheet named "Damini Portfolio DB".
 * 2. Rename/create 4 tabs (Sheets) inside it:
 *    - "Feedbacks" (Columns in first row: id, name, role, message, rating, date, created_at)
 *    - "Message Logs" (Columns in first row: id, name, email, phone, subject, message, date, created_at)
 *    - "Profile Configuration" (Columns in first row: Key, Value)
 *      -> Under 'Key' column, add: role, expertise, experience, education, mission, projects, skills, personality.
 *      -> Under 'Value' column, enter the details you want the Chatbot to learn.
 *    - "FAQ Knowledge Base" (Columns in first row: question, answer)
 *      -> Add custom questions and answers (e.g. "pricing", "availability") that you want the Chatbot to answer.
 * 
 * 3. Click Extensions -> Apps Script.
 * 4. Paste this code, save, and click "Deploy" -> "New Deployment".
 * 5. Choose type "Web App". Set "Execute as" to "Me", and "Who has access" to "Anyone".
 * 6. Deploy and copy the Web App URL.
 * 7. Paste it in your React project's `.env` file as `VITE_BACKEND_URL=<your_web_app_url>`
 */

function doGet(e) {
  var action = e.parameter.action;
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  
  var output = ContentService.createTextOutput();
  output.setMimeType(ContentService.MimeType.JSON);
  
  try {
    if (action === 'getData') {
      var feedbacksSheet = sheet.getSheetByName('Feedbacks');
      var feedbacks = [];
      if (feedbacksSheet && feedbacksSheet.getLastRow() > 1) {
        var data = feedbacksSheet.getDataRange().getValues();
        var headers = data[0];
        for (var i = 1; i < data.length; i++) {
          var obj = {};
          for (var j = 0; j < headers.length; j++) {
            obj[headers[j]] = data[i][j];
          }
          feedbacks.push(obj);
        }
      }
      
      var profileSheet = sheet.getSheetByName('Profile Configuration');
      var profile = {};
      if (profileSheet && profileSheet.getLastRow() > 1) {
        var data = profileSheet.getDataRange().getValues();
        for (var i = 1; i < data.length; i++) {
          if (data[i][0]) {
            profile[data[i][0]] = data[i][1];
          }
        }
      }
      
      var faqsSheet = sheet.getSheetByName('FAQ Knowledge Base');
      var faqs = [];
      if (faqsSheet && faqsSheet.getLastRow() > 1) {
        var data = faqsSheet.getDataRange().getValues();
        var headers = data[0];
        for (var i = 1; i < data.length; i++) {
          var obj = {};
          for (var j = 0; j < headers.length; j++) {
            obj[headers[j]] = data[i][j];
          }
          faqs.push(obj);
        }
      }
      
      var response = {
        success: true,
        feedbacks: feedbacks,
        profile: profile,
        faqs: faqs
      };
      output.setContent(JSON.stringify(response));
      return output;
    }
    
    if (action === 'getMessages') {
      var messagesSheet = sheet.getSheetByName('Message Logs');
      var messages = [];
      if (messagesSheet && messagesSheet.getLastRow() > 1) {
        var data = messagesSheet.getDataRange().getValues();
        var headers = data[0];
        for (var i = 1; i < data.length; i++) {
          var obj = {};
          for (var j = 0; j < headers.length; j++) {
            obj[headers[j]] = data[i][j];
          }
          messages.push(obj);
        }
      }
      output.setContent(JSON.stringify({ success: true, messages: messages }));
      return output;
    }
  } catch (err) {
    output.setContent(JSON.stringify({ success: false, error: err.toString() }));
    return output;
  }
}

function doPost(e) {
  var sheet = SpreadsheetApp.getActiveSpreadsheet();
  var output = ContentService.createTextOutput();
  output.setMimeType(ContentService.MimeType.JSON);
  
  try {
    var postData = JSON.parse(e.postData.contents);
    var action = postData.action;
    
    if (action === 'addFeedback') {
      var feedbacksSheet = sheet.getSheetByName('Feedbacks') || sheet.insertSheet('Feedbacks');
      if (feedbacksSheet.getLastRow() === 0) {
        feedbacksSheet.appendRow(['id', 'name', 'role', 'message', 'rating', 'date', 'created_at']);
      }
      var newId = 'fb-' + new Date().getTime() + '-' + Math.floor(Math.random()*1000);
      feedbacksSheet.appendRow([
        newId,
        postData.name || '',
        postData.role || '',
        postData.message || '',
        postData.rating || 5,
        postData.date || new Date().toLocaleDateString(),
        new Date().toISOString()
      ]);
      output.setContent(JSON.stringify({ success: true, id: newId }));
      return output;
    }
    
    if (action === 'addMessage') {
      var messagesSheet = sheet.getSheetByName('Message Logs') || sheet.insertSheet('Message Logs');
      if (messagesSheet.getLastRow() === 0) {
        messagesSheet.appendRow(['id', 'name', 'email', 'phone', 'subject', 'message', 'date', 'created_at']);
      }
      var newId = 'msg-' + new Date().getTime() + '-' + Math.floor(Math.random()*1000);
      messagesSheet.appendRow([
        newId,
        postData.name || '',
        postData.email || '',
        postData.phone || '',
        postData.subject || '',
        postData.message || '',
        new Date().toLocaleDateString(),
        new Date().toISOString()
      ]);
      output.setContent(JSON.stringify({ success: true, id: newId }));
      return output;
    }
    
    if (action === 'deleteFeedback') {
      var feedbacksSheet = sheet.getSheetByName('Feedbacks');
      if (feedbacksSheet) {
        var data = feedbacksSheet.getDataRange().getValues();
        for (var i = 1; i < data.length; i++) {
          if (data[i][0] === postData.id) {
            feedbacksSheet.deleteRow(i + 1);
            break;
          }
        }
      }
      output.setContent(JSON.stringify({ success: true }));
      return output;
    }
    
    if (action === 'deleteMessage') {
      var messagesSheet = sheet.getSheetByName('Message Logs');
      if (messagesSheet) {
        var data = messagesSheet.getDataRange().getValues();
        for (var i = 1; i < data.length; i++) {
          if (data[i][0] === postData.id) {
            messagesSheet.deleteRow(i + 1);
            break;
          }
        }
      }
      output.setContent(JSON.stringify({ success: true }));
      return output;
    }
  } catch (err) {
    output.setContent(JSON.stringify({ success: false, error: err.toString() }));
    return output;
  }
}
