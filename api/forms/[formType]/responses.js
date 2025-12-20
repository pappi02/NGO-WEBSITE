export default async function handler(req, res) {
  try {
    const { formType } = req.query;
    const allowed = new Set(['volunteer', 'partner', 'spread']);
    if (!allowed.has(formType)) {
      res.status(400).json({ error: 'Invalid form type' });
      return;
    }

    const upper = formType.toUpperCase();
    const sheetId = process.env[`VITE_${upper}_SHEET_ID`];
    const sheetName = process.env[`VITE_${upper}_SHEET_NAME`] || 'Form Responses 1';

    if (!sheetId) {
      res.status(400).json({ error: `Missing sheetId for ${formType}. Set VITE_${upper}_SHEET_ID` });
      return;
    }

    const params = new URLSearchParams({ tqx: 'out:csv', sheet: sheetName });
    const csvUrl = `https://docs.google.com/spreadsheets/d/${sheetId}/gviz/tq?${params.toString()}`;

    const response = await fetch(csvUrl, { redirect: 'follow' });

    if (!response.ok) {
      res.status(response.status).json({ error: `Upstream fetch failed: ${response.status}` });
      return;
    }

    const contentType = response.headers.get('content-type') || '';
    const text = await response.text();

    // If Google redirects to login, we get HTML, not CSV
    if (!contentType.includes('text/csv') && /<html/i.test(text)) {
      res.status(403).json({
        error: 'Sheet not publicly accessible',
        hint: 'Make the spreadsheet viewable by anyone or publish to web',
      });
      return;
    }

    const rows = parseCsv(text);
    const [, ...data] = rows; // drop header

    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

    res.status(200).json({ responses: data });
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching form responses', detail: String(err?.message || err) });
  }
}

function parseCsv(csvText) {
  const lines = csvText.replace(/\r\n/g, '\n').split('\n');
  return lines
    .filter(Boolean)
    .map((line) => {
      const cells = [];
      let value = '';
      let inQuotes = false;
      for (let i = 0; i < line.length; i += 1) {
        const char = line[i];
        const nextChar = line[i + 1];
        if (char === '"') {
          if (inQuotes && nextChar === '"') {
            value += '"';
            i += 1;
          } else {
            inQuotes = !inQuotes;
          }
        } else if (char === ',' && !inQuotes) {
          cells.push(value);
          value = '';
        } else {
          value += char;
        }
      }
      cells.push(value);
      return cells;
    });
}
