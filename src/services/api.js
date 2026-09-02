const TOKEN_URL =
  "https://integrate.elluciancloud.com/auth";

const DATA_CONNECT_BASE =
  "https://integrate.elluciancloud.com/data-connect/api";

const ethosApiKey = "5ea6fe5c-2f10-478c-923d-a4ca9554cd1e";

export async function getEllucianToken() {
  const res = await fetch(TOKEN_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${ethosApiKey}`
    }
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }

  const text = await res.text();

  let access_token;

  try {
    // Try parsing JSON
    const json = JSON.parse(text);
    access_token = json.access_token;
  } catch {
    // Fallback: it's already the token
    access_token = text;
  }

  console.log("Access Token:", access_token);

  return access_token;
}

export async function searchPersons(query) {
  const access_token = await getEllucianToken();

  const url =
   `${DATA_CONNECT_BASE}/BCCC-PERSON-SEARCH?searchString=${encodeURIComponent(query)}`;      

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${access_token}`
    }
  });

  if (!res.ok) {
    const err = await res.text();
    throw new Error(err);
  }

  const data = await res.json();
  console.log("API Response:", data);

  return data;
}