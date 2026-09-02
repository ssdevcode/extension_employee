// services/dataConnectService.js

export const searchEmployees = async ({
  bannerId,
  firstName,
  lastName,
  fullName
}) => {
  const baseUrl =
    "/api/data-connect/ss-dc-bccc-employees-search-test";

  const params = new URLSearchParams();

  // ✅ If fullName is provided → split it
  if (fullName && !firstName && !lastName) {
    const parts = fullName.trim().split(/\s+/);

    if (parts.length === 1) {
      // Only one name → treat as firstName
      firstName = parts[0];
    } else {
      firstName = parts[0];
      lastName = parts.slice(1).join(" ");
    }
  }

  if (bannerId) params.append("bannerId", bannerId);
  if (firstName) params.append("firstName", firstName);
  if (lastName) params.append("lastName", lastName);

  const response = await fetch(`${baseUrl}?${params.toString()}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    throw new Error("Failed to fetch employee data");
  }

  return await response.json();
};