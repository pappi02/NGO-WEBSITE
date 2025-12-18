// src/utils/googleSheetsApi.js
export class GoogleSheetsAPI {
  constructor() {
    this.apiKey = import.meta.env.VITE_GOOGLE_API_KEY;
    this.sheetId = import.meta.env.VITE_GOOGLE_SHEET_ID;
  }

  async getSheetData(sheetName) {
    if (!this.apiKey || !this.sheetId) {
      throw new Error('Google Sheets API not configured');
    }

    const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.sheetId}/values/${sheetName}?key=${this.apiKey}`;
    
    try {
      const response = await fetch(url);
      const data = await response.json();
      
      if (data.error) {
        throw new Error(data.error.message);
      }
      
      return data.values || [];
    } catch (error) {
      console.error('Google Sheets API Error:', error);
      throw error;
    }
  }

  async appendRow(sheetName, rowData) {
    if (!this.apiKey || !this.sheetId) {
      throw new Error('Google Sheets API not configured');
    }

    const url = `https://sheets.googleapis.com/v4/spreadsheets/${this.sheetId}/values/${sheetName}:append?valueInputOption=USER_ENTERED&key=${this.apiKey}`;
    
    try {
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          values: [rowData]
        })
      });
      
      const data = await response.json();
      return data;
    } catch (error) {
      console.error('Google Sheets Append Error:', error);
      throw error;
    }
  }
}
