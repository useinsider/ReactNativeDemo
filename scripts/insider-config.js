const fs = require('fs');
const path = require('path');

const root = process.argv[2] || path.join(__dirname, '..');
const files = {
  js: path.join(root, 'src', 'insider', 'config.generated.ts'),
  android: path.join(root, 'android', 'insider.properties'),
  ios: path.join(root, 'ios', 'Insider.generated.xcconfig'),
};

const savedPartner = () => {
  if (!fs.existsSync(files.js)) {
    return '';
  }
  const match = fs.readFileSync(files.js, 'utf8').match(/INSIDER_PARTNER = (".*")/);
  return match ? JSON.parse(match[1]) : '';
};

// Empty means "not set": the app, Gradle and Xcode then use the partner written in the project files.
const partner = process.env.INSIDER_PARTNER || savedPartner();

fs.writeFileSync(files.js, `export const INSIDER_PARTNER = ${JSON.stringify(partner)};\n`);
fs.writeFileSync(files.android, `INSIDER_PARTNER=${partner}\n`);
fs.writeFileSync(files.ios, `INSIDER_PARTNER = ${partner}\n`);
console.log(`[insider-config] INSIDER_PARTNER = ${partner || '(not set, using the partner in the project files)'}`);
