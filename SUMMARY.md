1. PatientList.js
- Data fetching: fetchPatients uses useCallback to call apiService.getPatients() with pagination and search, updates state, and handles errors.
- Search: handleSearch updates the search term and resets to page 1.
UI: Patient cards with click handlers, pagination controls, and empty state message.

2. PatientDetail.js
- Data fetching: fetchPatientData fetches patient details and records in parallel, updates state, and handles errors.
- UI: Patient information grid and medical records list with empty state handling.

3. ConsentManagement.js
- Data fetching: fetchConsents calls apiService.getConsents() with status filters (all/active/pending).
- Consent creation: handleCreateConsent builds a consent message, signs it via Web3, sends it to the API, then refreshes the list.
- Status updates: handleUpdateStatus updates status via API and refreshes the list.
- UI: Maps consents to cards showing patientId, purpose, status, dates, wallet addresses (truncated), and blockchain hashes. Includes action buttons for pending consents.

4. TransactionHistory.js
- Data fetching: fetchTransactions calls apiService.getTransactions() with the connected wallet address (if available).
- Date formatting: formatDate converts ISO timestamps to readable date/time strings.
- UI: Maps transactions to cards showing type (styled), status, from/to addresses (truncated), amount/currency, formatted timestamp, blockchain hash, and block number.

5. StatsDashboard.js
- Data fetching: fetchStats calls apiService.getStats() and updates state.
- UI: Responsive grid displaying 6 statistics (Total Patients, Total Records, Total Consents, Active Consents, - Pending Consents, Total Transactions) as cards with labels, values, and descriptions. Primary styling on the first card.