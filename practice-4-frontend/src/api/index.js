const API_URL = "http://localhost:3000/api/glasses";

export async function getGlasses() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function createGlasses(data) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function deleteGlasses(id) {
  await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });
}

export async function updateGlasses(id, data) {
  const res = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}