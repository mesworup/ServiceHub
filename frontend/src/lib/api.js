
const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";

// Refresh the access token using the stored refresh token.
async function refreshAccessToken() {
  const refresh = localStorage.getItem("refresh");

  if (!refresh) {
    throw new Error("No refresh token available.");
  }

  const response = await fetch(`${API_URL}/auth/refresh/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ refresh }),
  });

  if (!response.ok) {
    throw new Error("Session refresh failed.");
  }

  const data = await response.json();

  if (!data.access) {
    throw new Error("No new access token received.");
  }

  localStorage.setItem("access", data.access);

  // SimpleJWT may return a new refresh token when rotation is enabled.
  if (data.refresh) {
    localStorage.setItem("refresh", data.refresh);
  }

  return data.access;
}

// Send authenticated requests and automatically refresh expired access tokens.
async function authenticatedFetch(url, options = {}) {
  let access = localStorage.getItem("access");

  if (!access) {
    throw new Error("Please log in first.");
  }

  const makeRequest = (token) => {
    const headers = new Headers(options.headers);

    headers.set("Authorization", `Bearer ${token}`);

    return fetch(url, {
      ...options,
      headers,
    });
  };

  let response = await makeRequest(access);

  if (response.status !== 401) {
    return response;
  }

  try {
    access = await refreshAccessToken();
  } catch (error) {
    localStorage.removeItem("access");
    localStorage.removeItem("refresh");
    localStorage.removeItem("user");

    window.dispatchEvent(new Event("authChange"));

    throw new Error("Your session has expired. Please log in again.");
  }

  // Retry the original request once with the new access token.
  return makeRequest(access);
}

// Get all active services (public)
export async function getServices() {
  const response = await fetch(`${API_URL}/services/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to load services.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results || [];
}

// Login
export async function loginUser(username, password) {
  const response = await fetch(`${API_URL}/auth/login/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ username, password }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Login failed.");
  }

  localStorage.setItem("access", data.access);
  localStorage.setItem("refresh", data.refresh);
  localStorage.setItem("user", JSON.stringify(data.user));

  window.dispatchEvent(new Event("authChange"));

  return data;
}

// Register
export async function registerUser(userData) {
  const response = await fetch(`${API_URL}/auth/register/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(userData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.detail || JSON.stringify(data) || "Registration failed."
    );
  }

  return data;
}

// Get logged-in customer's bookings
export async function getMyBookings() {
  const response = await authenticatedFetch(`${API_URL}/bookings/my/`, {
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load bookings.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Get provider bookings
export async function getProviderBookings() {
  const response = await authenticatedFetch(
    `${API_URL}/bookings/provider/my/`,
    {
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch provider bookings.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Accept booking
export async function acceptBooking(bookingId) {
  const response = await authenticatedFetch(
    `${API_URL}/bookings/${bookingId}/accept/`,
    {
      method: "PATCH",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.detail || "Failed to accept booking.");
  }

  return data;
}

// Reject booking
export async function rejectBooking(bookingId) {
  const response = await authenticatedFetch(
    `${API_URL}/bookings/${bookingId}/reject/`,
    {
      method: "PATCH",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.detail || "Failed to reject booking.");
  }

  return data;
}

// Complete booking
export async function completeBooking(bookingId) {
  const response = await authenticatedFetch(
    `${API_URL}/bookings/${bookingId}/complete/`,
    {
      method: "PATCH",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(
      data.error || data.detail || "Failed to complete booking."
    );
  }

  return data;
}

// Cancel booking
export async function cancelBooking(bookingId) {
  const response = await authenticatedFetch(
    `${API_URL}/bookings/${bookingId}/cancel/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || data.error || "Cancellation failed.");
  }

  return data;
}

// Get providers (public)
export async function getProviders() {
  const response = await fetch(`${API_URL}/providers/`, {
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to load providers.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results || [];
}

// Get provider availability (public)
export async function getProviderAvailability(providerId) {
  const response = await fetch(
    `${API_URL}/providers/${providerId}/availability/`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Unable to load provider availability.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results || [];
}

// Create booking
export async function createBooking(bookingData) {
  const response = await authenticatedFetch(`${API_URL}/bookings/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object"
        ? Object.entries(data)
            .map(([key, value]) =>
              `${key}: ${Array.isArray(value) ? value.join(", ") : value}`
            )
            .join("\n")
        : "Booking failed.";

    throw new Error(message);
  }

  return data;
}

// Get logged-in provider's availability
export async function getMyAvailability() {
  const response = await authenticatedFetch(
    `${API_URL}/providers/my/availability/`,
    {
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load availability.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Create availability slot
export async function createAvailability(availabilityData) {
  const response = await authenticatedFetch(
    `${API_URL}/providers/my/availability/`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(availabilityData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// Update availability slot
export async function updateAvailability(id, availabilityData) {
  const response = await authenticatedFetch(
    `${API_URL}/providers/my/availability/${id}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(availabilityData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// Delete availability slot
export async function deleteAvailability(id) {
  const response = await authenticatedFetch(
    `${API_URL}/providers/my/availability/${id}/`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    let data = {};

    try {
      data = await response.json();
    } catch {
      // Response may not contain JSON.
    }

    throw new Error(data.detail || "Unable to delete availability.");
  }

  return true;
}

// Get admin dashboard statistics
export async function getAdminDashboard() {
  const response = await authenticatedFetch(
    `${API_URL}/auth/admin/dashboard/`,
    {
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load admin dashboard.");
  }

  return data;
}

// Get all users for admin
export async function getAdminUsers() {
  const response = await authenticatedFetch(
    `${API_URL}/auth/admin/users/`,
    {
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load users.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Get all services for admin
export async function getAdminServices() {
  const response = await authenticatedFetch(`${API_URL}/services/admin/`, {
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load services.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Create a service (admin)
export async function createAdminService(serviceData) {
  const response = await authenticatedFetch(`${API_URL}/services/admin/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(serviceData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// Update a service (admin)
export async function updateAdminService(id, serviceData) {
  const response = await authenticatedFetch(
    `${API_URL}/services/admin/${id}/`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(serviceData),
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// Delete a service (admin)
export async function deleteAdminService(id) {
  const response = await authenticatedFetch(
    `${API_URL}/services/admin/${id}/`,
    {
      method: "DELETE",
    }
  );

  if (!response.ok) {
    let data = {};

    try {
      data = await response.json();
    } catch {
      // Response may not contain JSON.
    }

    throw new Error(data.detail || "Unable to delete service.");
  }

  return true;
}

// Get all bookings for admin
export async function getAdminBookings(status = "") {
  const query = status ? `?status=${status}` : "";

  const response = await authenticatedFetch(
    `${API_URL}/bookings/admin/all/${query}`,
    {
      cache: "no-store",
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load bookings.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Get logged-in customer's reviews
export async function getMyReviews() {
  const response = await authenticatedFetch(`${API_URL}/reviews/all/`, {
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load reviews.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Create a review
export async function createReview(reviewData) {
  const response = await authenticatedFetch(`${API_URL}/reviews/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(reviewData),
  });

  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object"
        ? Object.entries(data)
            .map(([key, value]) =>
              `${key}: ${Array.isArray(value) ? value.join(", ") : value}`
            )
            .join("\n")
        : "Unable to submit review.";

    throw new Error(message);
  }

  return data;
}

// Get public reviews, optionally filtered by service
export async function getPublicReviews(serviceId = "") {
  const query = serviceId ? `?service=${serviceId}` : "";

  const response = await fetch(
    `${API_URL}/reviews/public/${query}`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Unable to load public reviews.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results || [];
}
