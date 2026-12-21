
import { useEffect, useState } from "react";
import "./Dashboard.css";

const API_URL = "http://127.0.0.1:8000/api/v1/loan";

// Initial values for all 11 loan input fields
const initialForm = {
  no_of_dependents: "",
  education: "Graduate",
  self_employed: "No",
  income_annum: "",
  loan_amount: "",
  loan_term: "",
  cibil_score: "",
  residential_assets_value: "",
  commercial_assets_value: "",
  luxury_assets_value: "",
  bank_asset_value: ""
};

function Dashboard({ onLogout }) {

  // Store loan form values
  const [formData, setFormData] = useState(initialForm);

  // Store prediction result
  const [result, setResult] = useState(null);

  // Store application history
  const [history, setHistory] = useState([]);

  // Store loading and error states
  const [loading, setLoading] = useState(false);
  const [historyLoading, setHistoryLoading] = useState(true);
  const [error, setError] = useState("");
  const [historyError, setHistoryError] = useState("");

  // Get JWT token from browser storage
  const token = localStorage.getItem("access_token");


  // Reusable function for protected API requests
  async function apiRequest(endpoint, options = {}) {

    const response = await fetch(`${API_URL}${endpoint}`, {
      ...options,

      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${token}`,
        ...options.headers
      }
    });

    const data = await response.json();

    if (response.status === 401) {
      localStorage.removeItem("access_token");
      onLogout();
      throw new Error("Your session has expired. Please log in again.");
    }

    if (!response.ok) {
      throw new Error(data.detail || "Request failed.");
    }

    return data;
  }


  // Load the logged-in user's application history
  async function loadHistory() {

    setHistoryLoading(true);
    setHistoryError("");

    try {

      const data = await apiRequest("/history", {
        method: "GET"
      });

      setHistory(data);

    } catch (err) {

      setHistoryError(err.message);

    } finally {

      setHistoryLoading(false);

    }
  }


  // Load history when the dashboard first opens
  useEffect(() => {
    loadHistory();
  }, []);


  // Update form values when the user types
  function handleChange(event) {

    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));

  }


  // Submit loan application for prediction
  async function handlePrediction(event) {

    event.preventDefault();

    setLoading(true);
    setError("");
    setResult(null);

    // Convert numeric form values into JavaScript numbers
    const applicationData = {
      ...formData,
      no_of_dependents: Number(formData.no_of_dependents),
      income_annum: Number(formData.income_annum),
      loan_amount: Number(formData.loan_amount),
      loan_term: Number(formData.loan_term),
      cibil_score: Number(formData.cibil_score),
      residential_assets_value: Number(formData.residential_assets_value),
      commercial_assets_value: Number(formData.commercial_assets_value),
      luxury_assets_value: Number(formData.luxury_assets_value),
      bank_asset_value: Number(formData.bank_asset_value)
    };

    try {

      const data = await apiRequest("/predict", {
        method: "POST",
        body: JSON.stringify(applicationData)
      });

      setResult(data);

      // Clear form after successful prediction
      setFormData(initialForm);

      // Refresh history so the new application appears
      await loadHistory();

    } catch (err) {

      setError(err.message);

    } finally {

      setLoading(false);

    }
  }


  // Format probability as percentage
  function formatProbability(value) {

    return `${(Number(value) * 100).toFixed(2)}%`;

  }


  // Format application date
  function formatDate(dateValue) {

    return new Date(dateValue).toLocaleString();

  }


  // Logout
  function handleLogout() {

    localStorage.removeItem("access_token");
    onLogout();

  }


  return (

    <div className="dashboard-page">

      {/* Dashboard Header */}
      <header className="dashboard-header">

        <div className="dashboard-brand">
          <div className="dashboard-logo">AI</div>

          <div>
            <h1>Loan<span>AI</span></h1>
            <p>AI Loan Approval System</p>
          </div>
        </div>

        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          Logout
        </button>

      </header>


      <main className="dashboard-container">

        {/* Page Heading */}
        <div className="dashboard-heading">
          <h2>Loan Dashboard</h2>
          <p>Submit a loan application and view your prediction history.</p>
        </div>


        {/* Loan Application Form */}
        <section className="dashboard-card">

          <div className="section-heading">
            <h3>Loan Application Form</h3>
            <p>Enter the applicant's financial information.</p>
          </div>


          <form onSubmit={handlePrediction}>

            <div className="loan-form-grid">

              <div className="form-group">
                <label>Number of Dependents</label>
                <input
                  type="number"
                  name="no_of_dependents"
                  value={formData.no_of_dependents}
                  onChange={handleChange}
                  min="0"
                  step="1"
                  placeholder="e.g. 2"
                  required
                />
              </div>


              <div className="form-group">
                <label>Education</label>
                <select
                  name="education"
                  value={formData.education}
                  onChange={handleChange}
                  required
                >
                  <option value="Graduate">Graduate</option>
                  <option value="Not Graduate">Not Graduate</option>
                </select>
              </div>


              <div className="form-group">
                <label>Self Employed</label>
                <select
                  name="self_employed"
                  value={formData.self_employed}
                  onChange={handleChange}
                  required
                >
                  <option value="No">No</option>
                  <option value="Yes">Yes</option>
                </select>
              </div>


              <div className="form-group">
                <label>Annual Income</label>
                <input
                  type="number"
                  name="income_annum"
                  value={formData.income_annum}
                  onChange={handleChange}
                  min="0"
                  step="any"
                  placeholder="e.g. 5000000"
                  required
                />
              </div>


              <div className="form-group">
                <label>Loan Amount</label>
                <input
                  type="number"
                  name="loan_amount"
                  value={formData.loan_amount}
                  onChange={handleChange}
                  min="0"
                  step="any"
                  placeholder="e.g. 10000000"
                  required
                />
              </div>


              <div className="form-group">
                <label>Loan Term (Years)</label>
                <input
                  type="number"
                  name="loan_term"
                  value={formData.loan_term}
                  onChange={handleChange}
                  min="0"
                  step="any"
                  placeholder="e.g. 10"
                  required
                />
              </div>


              <div className="form-group">
                <label>CIBIL Score</label>
                <input
                  type="number"
                  name="cibil_score"
                  value={formData.cibil_score}
                  onChange={handleChange}
                  min="0"
                  step="any"
                  placeholder="e.g. 750"
                  required
                />
              </div>


              <div className="form-group">
                <label>Residential Assets Value</label>
                <input
                  type="number"
                  name="residential_assets_value"
                  value={formData.residential_assets_value}
                  onChange={handleChange}
                  step="any"
                  placeholder="Enter value"
                  required
                />
              </div>


              <div className="form-group">
                <label>Commercial Assets Value</label>
                <input
                  type="number"
                  name="commercial_assets_value"
                  value={formData.commercial_assets_value}
                  onChange={handleChange}
                  step="any"
                  placeholder="Enter value"
                  required
                />
              </div>


              <div className="form-group">
                <label>Luxury Assets Value</label>
                <input
                  type="number"
                  name="luxury_assets_value"
                  value={formData.luxury_assets_value}
                  onChange={handleChange}
                  step="any"
                  placeholder="Enter value"
                  required
                />
              </div>


              <div className="form-group">
                <label>Bank Assets Value</label>
                <input
                  type="number"
                  name="bank_asset_value"
                  value={formData.bank_asset_value}
                  onChange={handleChange}
                  step="any"
                  placeholder="Enter value"
                  required
                />
              </div>

            </div>


            {error && (
              <div className="dashboard-error">
                {error}
              </div>
            )}


            <button
              type="submit"
              className="predict-button"
              disabled={loading}
            >
              {loading ? "Processing Application..." : "Predict Loan Approval"}
            </button>

          </form>

        </section>


        {/* Prediction Result */}
        {result && (

          <section className="dashboard-card result-card">

            <div className="section-heading">
              <h3>Prediction Result</h3>
              <p>Application ID: #{result.application_id}</p>
            </div>

            <div className={
              result.prediction === "Approved"
                ? "prediction-status approved"
                : "prediction-status rejected"
            }>
              {result.prediction}
            </div>

            <h4>Class Probabilities</h4>

            <div className="probability-grid">

              {Object.entries(result.class_probabilities).map(
                ([label, probability]) => (

                  <div className="probability-item" key={label}>
                    <span>{label}</span>
                    <strong>{formatProbability(probability)}</strong>
                  </div>

                )
              )}

            </div>

            <p className="prediction-notice">
              {result.notice}
            </p>

          </section>

        )}


        {/* Application History */}
        <section className="dashboard-card history-card">

          <div className="section-heading history-heading">

            <div>
              <h3>Application History</h3>
              <p>Your previous loan prediction applications.</p>
            </div>

            <button
              type="button"
              className="refresh-button"
              onClick={loadHistory}
              disabled={historyLoading}
            >
              {historyLoading ? "Loading..." : "Refresh"}
            </button>

          </div>


          {historyLoading ? (

            <p className="empty-message">Loading application history...</p>

          ) : historyError ? (

            <div className="dashboard-error">
              {historyError}
            </div>

          ) : history.length === 0 ? (

            <p className="empty-message">
              You have not submitted any loan applications yet.
            </p>

          ) : (

            <div className="history-table-wrapper">

              <table className="history-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Loan Amount</th>
                    <th>Annual Income</th>
                    <th>CIBIL Score</th>
                    <th>Prediction</th>
                    <th>Date</th>
                  </tr>
                </thead>

                <tbody>

                  {history.map((application) => (

                    <tr key={application.id}>

                      <td>#{application.id}</td>

                      <td>
                        {Number(application.loan_amount).toLocaleString()}
                      </td>

                      <td>
                        {Number(application.income_annum).toLocaleString()}
                      </td>

                      <td>{application.cibil_score}</td>

                      <td>
                        <span className={
                          application.prediction === "Approved"
                            ? "history-status approved"
                            : "history-status rejected"
                        }>
                          {application.prediction}
                        </span>
                      </td>

                      <td>{formatDate(application.created_at)}</td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

        </section>

        <footer className="dashboard-footer">
          AI Loan Approval System · Powered by Machine Learning
        </footer>

      </main>

    </div>

  );

}

export default Dashboard;
