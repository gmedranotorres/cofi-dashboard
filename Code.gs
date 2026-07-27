/**
 * COFI outreach dashboard data endpoint.
 *
 * This endpoint intentionally returns only the fields needed by the public
 * dashboard. Do not add names, addresses, phone numbers, emails, or notes.
 */
function doGet() {
  try {
    const spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = spreadsheet.getSheetByName("Form Responses 1");

    if (!sheet) {
      throw new Error('Sheet "Form Responses 1" was not found.');
    }

    const data = sheet.getDataRange().getValues();

    if (data.length <= 1) {
      return jsonResponse({
        records: [],
        generatedAt: new Date().toISOString()
      });
    }

    const headers = data[0].map(header => String(header).trim());
    const columns = {
      date: findColumn(headers, "Date of Outreach"),
      community: findColumn(headers, "What community was outreach done?"),
      activity: findColumn(headers, "What type of activity are you reporting?"),
      doorsKnocked: findColumn(headers, "How many doors knocked?"),
      peopleSpokenTo: findColumn(headers, "How many people did you speak to?"),
      flyersDistributed: findColumn(
        headers,
        "How many doorhangers/flyers distributed?"
      ),
      childrenFound: findColumn(
        headers,
        "How many children aged 0-5 did you find (regardless of enrollment)?"
      ),
      children34: findColumn(
        headers,
        "How many children aged 3-4 are interested in enrolling?"
      ),
      children02: findColumn(
        headers,
        "How many children aged 0-2 are interested in enrolling?"
      ),
      timestamp: findColumn(headers, "Timestamp")
    };

    const timeZone = spreadsheet.getSpreadsheetTimeZone();
    const records = [];

    for (let rowIndex = 1; rowIndex < data.length; rowIndex++) {
      const row = data[rowIndex];
      const community = String(row[columns.community] || "").trim();

      if (!community) {
        continue;
      }

      records.push({
        date: formatDashboardDate(
          row[columns.date] || row[columns.timestamp],
          timeZone
        ),
        community: community,
        activity: String(row[columns.activity] || "Unknown").trim(),
        doorsKnocked: toNumber(row[columns.doorsKnocked]),
        peopleSpokenTo: toNumber(row[columns.peopleSpokenTo]),
        flyersDistributed: toNumber(row[columns.flyersDistributed]),
        childrenFound: toNumber(row[columns.childrenFound]),
        children34: toNumber(row[columns.children34]),
        children02: toNumber(row[columns.children02])
      });
    }

    return jsonResponse({
      records: records,
      generatedAt: new Date().toISOString()
    });
  } catch (error) {
    return jsonResponse({
      error: error.message,
      records: []
    });
  }
}

function findColumn(headers, headerName) {
  const index = headers.indexOf(headerName);

  if (index === -1) {
    throw new Error("Missing required column: " + headerName);
  }

  return index;
}

function formatDashboardDate(value, timeZone) {
  if (!value) {
    return "";
  }

  const date = value instanceof Date ? value : new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "";
  }

  return Utilities.formatDate(date, timeZone, "yyyy-MM-dd");
}

function toNumber(value) {
  const normalizedValue =
    typeof value === "string" ? value.replace(/,/g, "").trim() : value;
  const number = Number(normalizedValue);

  return Number.isFinite(number) ? number : 0;
}

function jsonResponse(value) {
  return ContentService
    .createTextOutput(JSON.stringify(value))
    .setMimeType(ContentService.MimeType.JSON);
}
