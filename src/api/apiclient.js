// src/api/apiClient.js

// Replace with your actual API Gateway URL from AWS Console
const API_URL = "https://0ra5iktuda.execute-api.ap-southeast-2.amazonaws.com/default";

export async function createPatient(patientData) {
  const response = await fetch(`${API_URL}/patients`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patientData),
  });
  return response.json();
}

export async function createRecord(recordData) {
  const response = await fetch(`${API_URL}/patient-records`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(recordData),
  });
  return response.json();
}

export async function addDoctor(doctorData) {
  const response = await fetch(`${API_URL}/doctors`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(doctorData),
  });
  return response.json();
}
