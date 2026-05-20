const xlsx = require('xlsx');
const path = require('path');
const fs = require('fs');

function getExcelData(filePath, sheetName) {
    const resolvedPath = path.resolve(filePath);

    if (!fs.existsSync(resolvedPath)) {
        throw new Error(`File not found: ${resolvedPath}. Please verify the file path exists.`);
    }

    const workbook = xlsx.readFile(resolvedPath);
    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
        throw new Error(`Sheet "${sheetName}" not found in workbook.`);
    }

    const data = xlsx.utils.sheet_to_json(worksheet);
    return data;
}

module.exports = { getExcelData };
