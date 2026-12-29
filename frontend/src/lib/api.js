const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://127.0.0.1:8000/api";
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

// for login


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

  // Save JWT tokens
  localStorage.setItem("access", data.access);
  localStorage.setItem("refresh", data.refresh);

  // Save user information and role
  localStorage.setItem("user", JSON.stringify(data.user));
  
  window.dispatchEvent(new Event("authChange"));
  return data;
}



//for register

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


// read booking
export async function getMyBookings() {
  const token = localStorage.getItem("access");

  const response = await fetch(`${API_URL}/bookings/my/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  if (!response.ok) {
    throw new Error("Unable to load bookings.");
  }

  const data = await response.json();

  return Array.isArray(data) ? data : data.results || [];
}

// Read provider bookings
export async function getProviderBookings() {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(
    `${API_URL}/bookings/provider/my/`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(
    `${API_URL}/bookings/${bookingId}/accept/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(
    `${API_URL}/bookings/${bookingId}/reject/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(
    `${API_URL}/bookings/${bookingId}/complete/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || data.detail || "Failed to complete booking.");
  }

  return data;
}


//cancel booking
export async function cancelBooking(bookingId) {
  const token = localStorage.getItem("access");

  const response = await fetch(
    `${API_URL}/bookings/${bookingId}/cancel/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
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


// providers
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

export async function createBooking(bookingData) {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in before booking a service.");
  }

  const response = await fetch(`${API_URL}/bookings/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(bookingData),
  });

  const data = await response.json();

  if (!response.ok) {
    const message =
      typeof data === "object"
        ? Object.entries(data)
            .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : value}`)
            .join("\n")
        : "Booking failed.";

    throw new Error(message);
  }

  return data;
}


// Provider availability management

// Get logged-in provider's availability slots
export async function getMyAvailability() {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(`${API_URL}/providers/my/availability/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load availability.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Create a new availability slot
export async function createAvailability(availabilityData) {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(`${API_URL}/providers/my/availability/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(availabilityData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(JSON.stringify(data));
  }

  return data;
}

// Update an availability slot
export async function updateAvailability(id, availabilityData) {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(
    `${API_URL}/providers/my/availability/${id}/`,
    {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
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

// Delete an unused availability slot
export async function deleteAvailability(id) {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(
    `${API_URL}/providers/my/availability/${id}/`,
    {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(`${API_URL}/auth/admin/dashboard/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load admin dashboard.");
  }

  return data;
}

// Get all users for admin management
export async function getAdminUsers() {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(`${API_URL}/auth/admin/users/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load users.");
  }

  return Array.isArray(data) ? data : data.results || [];
}



// Get all services for admin
export async function getAdminServices() {
  const token = localStorage.getItem("access");

  const response = await fetch(`${API_URL}/services/admin/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Unable to load services.");
  }

  return Array.isArray(data) ? data : data.results || [];
}

// Create a service
export async function createAdminService(serviceData) {
  const token = localStorage.getItem("access");

  const response = await fetch(`${API_URL}/services/admin/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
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

// Update a service
export async function updateAdminService(id, serviceData) {
  const token = localStorage.getItem("access");

  const response = await fetch(`${API_URL}/services/admin/${id}/`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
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

// Delete a service
export async function deleteAdminService(id) {
  const token = localStorage.getItem("access");

  const response = await fetch(`${API_URL}/services/admin/${id}/`, {
    method: "DELETE",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    let data = {};

    try {
      data = await response.json();
    } catch {}

    throw new Error(data.detail || "Unable to delete service.");
  }

  return true;
}

// Get all bookings for admin management
export async function getAdminBookings(status = "") {
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const query = status ? `?status=${status}` : "";

  const response = await fetch(
    `${API_URL}/bookings/admin/all/${query}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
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
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(`${API_URL}/reviews/all/`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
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
  const token = localStorage.getItem("access");

  if (!token) {
    throw new Error("Please log in first.");
  }

  const response = await fetch(`${API_URL}/reviews/`, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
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