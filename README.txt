CHILD SAFETY MONITORING APP | CAP205
Krish Sangra and Harmanpreet Singh | D2512 Group 1

QUICK DEMO (no Python or Firebase needed)
Extract the ZIP. Open index.html in Chrome, or open the folder in VS Code and use Live Server on index.html. Live Server on localhost is recommended for browser location permission. Login: parent@gmail.com / 123456, or click Open Demo Dashboard. Demo data is temporary and cleared on logout/reload. Registration requires Firebase.

FIREBASE SETUP (optional cloud mode, required for real registration and persistence)
1. Create your own project at https://console.firebase.google.com/ and add a Web app.
2. Enable Authentication > Sign-in method > Email/Password.
3. Create a Cloud Firestore database in production mode. Publish the supplied firestore.rules in the Rules tab. Do not use open test rules.
4. Copy the web app config object into firebase-config.js in place of null. Never include a service account key.
5. Serve using VS Code Live Server on localhost or HTTPS. Add the host to authorized domains if required. Register a test account and sign in. Use sample data only. Internet is required for Firebase.
6. Test with two separate accounts to verify data isolation before using cloud mode. Cloud setup has not been executed against a real Firebase project by the author of this package.

DEMONSTRATION
Login; edit sample child profile; request location and allow or deny permission; show latitude, longitude, accuracy and timestamp if available; click Send SOS and confirm; show saved record; show safety tips; resize browser to mobile width; logout. In cloud mode log in again to check persistence.

LIMITATIONS
Location is the device opening this website, not a remote child's phone. No continuous tracking, real emergency dispatch, SMS or push notifications. SOS stores up to 30 records with last available location. Demo mode is not secure authentication. Firebase rules isolate accounts but this is an academic prototype, not a production child-safety service. Do not use real children's information. Future enhancements in the report are not implemented.

FILES
index.html: login and dashboard; style.css: responsive layout; app.js: validation, account and dashboard logic; firebase-config.js: configuration; firestore.rules: account access rules.

TEST CHECKLIST (perform before submission)
Wrong login rejected; correct login opens dashboard; profile edit saves; location denied handled; location allowed displays details; SOS record saved; logout returns to login; narrow screen usable; Firebase registration, persistence and cross-account access checked after configuration. These are manual test instructions, not claimed test results.
