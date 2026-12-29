
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  getAdminServices,
  createAdminService,
  updateAdminService,
  deleteAdminService,
} from "../../../lib/api";

const emptyForm = {
  name: "",
  description: "",
  price: "",
  category: "",
  image: "",
  is_active: true,
};

export default function AdminServicesPage() {
  const router = useRouter();

  const [services, setServices] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  async function loadServices() {
    try {
      setError("");
      const data = await getAdminServices();
      setServices(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const token = localStorage.getItem("access");
    const user = JSON.parse(localStorage.getItem("user") || "null");

    if (!token) {
      router.push("/login");
      return;
    }

    if (user?.role !== "admin") {
      router.push("/dashboard");
      return;
    }

    loadServices();
  }, [router]);

  function handleChange(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  function startEditing(service) {
    setEditingId(service.id);
    setForm({
      name: service.name,
      description: service.description,
      price: service.price,
      category: service.category,
      image: service.image || "",
      is_active: service.is_active,
    });

    setSuccess("");
    setError("");

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();

    try {
      setSaving(true);
      setError("");
      setSuccess("");

      const serviceData = {
        ...form,
        price: Number(form.price),
      };

      if (editingId) {
        await updateAdminService(editingId, serviceData);
        setSuccess("Service updated successfully.");
      } else {
        await createAdminService(serviceData);
        setSuccess("Service created successfully.");
      }

      resetForm();
      await loadServices();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function toggleStatus(service) {
    try {
      setError("");
      setSuccess("");

      await updateAdminService(service.id, {
        is_active: !service.is_active,
      });

      setSuccess(
        `${service.name} ${service.is_active ? "deactivated" : "activated"}.`
      );

      await loadServices();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDelete(service) {
    const confirmed = window.confirm(
      `Are you sure you want to delete ${service.name}?`
    );

    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");

      await deleteAdminService(service.id);

      setSuccess("Service deleted successfully.");
      await loadServices();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-light-green flex items-center justify-center px-6">
        <div className="text-center">
          <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-4 border-blue-100 border-t-primary" />
          <p className="font-medium text-text-muted">
            Loading services...
          </p>
        </div>
      </main>
    );
  }

  const activeCount = services.filter(
    (service) => service.is_active
  ).length;

  const inactiveCount = services.length - activeCount;

  return (
    <main className="min-h-screen bg-light-green px-5 py-8 sm:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Back navigation */}
        <button
          onClick={() => router.push("/admin/dashboard")}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:text-primary-dark"
        >
          <span className="text-lg">←</span>
          Back to Admin Dashboard
        </button>

        {/* Header */}
        <section className="relative mt-6 mb-10 overflow-hidden rounded-3xl bg-gradient-to-r from-primary-dark via-blue-800 to-primary p-8 text-white shadow-lg sm:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
          <div className="absolute -bottom-24 right-40 h-64 w-64 rounded-full bg-blue-300/20 blur-3xl" />

          <div className="relative">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold tracking-wider text-blue-100">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              SERVICEHUB ADMIN PANEL
            </div>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Manage Services
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-blue-100 sm:text-base">
              Create, update and manage the services available on ServiceHub.
            </p>
          </div>
        </section>

        {/* Notifications */}
        {error && (
          <div className="mb-5 flex items-start justify-between gap-4 rounded-2xl border border-red-200 bg-red-50 p-5">
            <div>
              <p className="font-semibold text-red-700">
                Something went wrong
              </p>
              <p className="mt-1 text-sm text-red-600">{error}</p>
            </div>
            <button
              onClick={() => setError("")}
              className="font-bold text-red-500"
            >
              ✕
            </button>
          </div>
        )}

        {success && (
          <div className="mb-5 flex items-center justify-between gap-4 rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
            <p className="text-sm font-semibold text-emerald-700">
              ✓ {success}
            </p>
            <button
              onClick={() => setSuccess("")}
              className="font-bold text-emerald-600"
            >
              ✕
            </button>
          </div>
        )}

        {/* Statistics */}
        <section className="mb-10">
          <div className="mb-5">
            <h2 className="text-xl font-bold text-text-main">
              Service Overview
            </h2>
            <p className="mt-1 text-sm text-text-muted">
              Overview of services listed on the platform.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <StatCard
              title="Total Services"
              value={services.length}
              icon="📋"
              description="All listed services"
            />

            <StatCard
              title="Active Services"
              value={activeCount}
              icon="✅"
              description="Available to customers"
            />

            <StatCard
              title="Inactive Services"
              value={inactiveCount}
              icon="⏸️"
              description="Currently unavailable"
            />
          </div>
        </section>

        {/* Create / Edit form */}
        <section className="mb-10 overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">
          <div className="border-b border-border-soft bg-slate-50/70 p-6">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary-light text-xl">
                {editingId ? "✏️" : "＋"}
              </div>

              <div>
                <h2 className="text-xl font-bold text-text-main">
                  {editingId ? "Edit Service" : "Add New Service"}
                </h2>
                <p className="mt-1 text-sm text-text-muted">
                  {editingId
                    ? "Update the details of this service."
                    : "Add a new service to your platform."}
                </p>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-5 p-6 md:grid-cols-2">

            <FormField label="Service Name">
              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="e.g. Plumbing"
              />
            </FormField>

            <FormField label="Category">
              <input
                name="category"
                value={form.category}
                onChange={handleChange}
                required
                className="form-input"
                placeholder="e.g. Home Repair"
              />
            </FormField>

            <FormField label="Price (NPR)">
              <input
                type="number"
                name="price"
                value={form.price}
                onChange={handleChange}
                min="0"
                step="0.01"
                required
                className="form-input"
                placeholder="1000"
              />
            </FormField>

            <FormField label="Image URL (optional)">
              <input
                type="url"
                name="image"
                value={form.image}
                onChange={handleChange}
                className="form-input"
                placeholder="https://example.com/image.jpg"
              />
            </FormField>

            <div className="md:col-span-2">
              <FormField label="Description">
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="form-input resize-y"
                  placeholder="Describe the service..."
                />
              </FormField>
            </div>

            <label className="flex w-fit cursor-pointer items-center gap-3 rounded-xl border border-border-soft bg-slate-50 px-4 py-3 text-sm font-medium text-text-main">
              <input
                type="checkbox"
                name="is_active"
                checked={form.is_active}
                onChange={handleChange}
                className="h-4 w-4 accent-[#2563EB]"
              />
              Active service
            </label>

            <div className="flex flex-wrap items-center gap-3 md:col-span-2">
              <button
                type="submit"
                disabled={saving}
                className="rounded-xl bg-primary px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving
                  ? "Saving..."
                  : editingId
                    ? "Update Service"
                    : "Create Service"}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl border border-border-soft px-6 py-3 font-semibold text-text-main transition hover:bg-slate-50"
                >
                  Cancel Editing
                </button>
              )}
            </div>

          </form>
        </section>

        {/* Service list */}
        <section className="overflow-hidden rounded-2xl border border-border-soft bg-white shadow-sm">
          <div className="flex flex-col gap-2 border-b border-border-soft p-6 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-xl font-bold text-text-main">
                All Services
              </h2>
              <p className="mt-1 text-sm text-text-muted">
                View and manage your existing services.
              </p>
            </div>

            <span className="w-fit rounded-full bg-primary-light px-4 py-2 text-sm font-semibold text-primary">
              {services.length} Services
            </span>
          </div>

          {services.length === 0 ? (
            <div className="px-6 py-16 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary-light text-3xl">
                📋
              </div>
              <h3 className="mt-4 font-bold text-text-main">
                No services found
              </h3>
              <p className="mt-2 text-sm text-text-muted">
                Add your first service using the form above.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[800px] text-left text-sm">
                <thead className="bg-slate-50">
                  <tr className="text-xs uppercase tracking-wider text-text-muted">
                    <th className="px-6 py-4 font-semibold">Service</th>
                    <th className="px-6 py-4 font-semibold">Category</th>
                    <th className="px-6 py-4 font-semibold">Price</th>
                    <th className="px-6 py-4 font-semibold">Status</th>
                    <th className="px-6 py-4 font-semibold">Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {services.map((service) => (
                    <tr
                      key={service.id}
                      className="border-t border-border-soft transition hover:bg-blue-50/50"
                    >
                      <td className="px-6 py-5">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-primary-light text-xl">
                            {service.image ? (
                              <img
                                src={service.image}
                                alt={service.name}
                                className="h-full w-full object-cover"
                              />
                            ) : (
                              "🛠️"
                            )}
                          </div>
                          <span className="font-semibold text-text-main">
                            {service.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-5 text-text-muted">
                        {service.category}
                      </td>

                      <td className="px-6 py-5 font-semibold text-text-main">
                        NPR {service.price}
                      </td>

                      <td className="px-6 py-5">
                        <span
                          className={`inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold ${
                            service.is_active
                              ? "bg-emerald-50 text-emerald-700"
                              : "bg-red-50 text-red-700"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              service.is_active
                                ? "bg-emerald-500"
                                : "bg-red-500"
                            }`}
                          />
                          {service.is_active ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-6 py-5">
                        <div className="flex flex-wrap gap-3">
                          <button
                            onClick={() => startEditing(service)}
                            className="font-semibold text-primary transition hover:text-primary-dark"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => toggleStatus(service)}
                            className="font-semibold text-amber-600 transition hover:text-amber-800"
                          >
                            {service.is_active ? "Deactivate" : "Activate"}
                          </button>

                          <button
                            onClick={() => handleDelete(service)}
                            className="font-semibold text-red-600 transition hover:text-red-800"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-border-soft bg-slate-50 px-6 py-4">
            <p className="text-xs text-text-muted">
              Showing {services.length} service
              {services.length !== 1 ? "s" : ""}.
            </p>
          </div>
        </section>

      </div>

      <style jsx>{`
        .form-input {
          width: 100%;
          border: 1px solid #e2e8f0;
          border-radius: 0.75rem;
          padding: 0.75rem 1rem;
          color: #1e293b;
          background: white;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .form-input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.12);
        }
      `}</style>
    </main>
  );
}

function StatCard({ title, value, icon, description }) {
  return (
    <div className="group rounded-2xl border border-border-soft bg-white p-6 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-blue-200 hover:shadow-md">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-semibold text-text-muted">{title}</p>
          <p className="mt-3 text-3xl font-bold tracking-tight text-text-main">
            {value}
          </p>
        </div>

        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-light text-2xl">
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-text-muted">{description}</p>
    </div>
  );
}

function FormField({ label, children }) {
  return (
    <div>
      <label className="mb-2 block text-sm font-semibold text-text-main">
        {label}
      </label>
      {children}
    </div>
  );
}
