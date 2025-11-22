import { useState } from 'react';
import type { FormEvent } from 'react';

const Contact = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    type: 'client',
  });

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    alert(`Thanks ${formState.name}! We will get back to you shortly.`);
    setFormState({
      name: '',
      email: '',
      phone: '',
      message: '',
      type: 'client',
    });
  };

  return (
    <div className="mx-auto max-w-5xl space-y-12 px-4 py-16">
      <section className="space-y-4 text-center">
        <h1 className="text-4xl font-semibold text-slate-900">Connect with Hello Future</h1>
        <p className="text-lg text-slate-600">
          Whether you are a client, prospect, or agent partner, we are here to answer questions and co-create solutions.
        </p>
      </section>
      <div className="grid gap-10 md:grid-cols-2 md:items-start">
        <form onSubmit={handleSubmit} className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <label className="text-sm font-medium text-slate-700">I am a</label>
            <select
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.type}
              onChange={(event) => setFormState((prev) => ({ ...prev, type: event.target.value }))}
            >
              <option value="client">Client</option>
              <option value="agent">Agent</option>
              <option value="admin">Admin</option>
              <option value="partner">Partner</option>
            </select>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="name">
              Full Name
            </label>
            <input
              id="name"
              required
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.name}
              onChange={(event) => setFormState((prev) => ({ ...prev, name: event.target.value }))}
            />
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                value={formState.email}
                onChange={(event) => setFormState((prev) => ({ ...prev, email: event.target.value }))}
              />
            </div>
            <div>
              <label className="text-sm font-medium text-slate-700" htmlFor="phone">
                Phone
              </label>
              <input
                id="phone"
                className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
                value={formState.phone}
                onChange={(event) => setFormState((prev) => ({ ...prev, phone: event.target.value }))}
              />
            </div>
          </div>
          <div>
            <label className="text-sm font-medium text-slate-700" htmlFor="message">
              How can we help?
            </label>
            <textarea
              id="message"
              rows={4}
              className="mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              value={formState.message}
              onChange={(event) => setFormState((prev) => ({ ...prev, message: event.target.value }))}
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-500"
          >
            Submit Inquiry
          </button>
        </form>
        <div className="space-y-6">
          <div className="rounded-3xl bg-indigo-50 p-6">
            <h2 className="text-xl font-semibold text-indigo-900">Head Office</h2>
            <p className="mt-2 text-sm text-indigo-900">
              3rd Floor, FutureWorks Towers, Indiranagar, Bengaluru 560038
            </p>
            <p className="mt-2 text-sm text-indigo-900">Phone: +91-98765-43210</p>
            <p className="text-sm text-indigo-900">Email: hello@hellofuturefin.com</p>
          </div>
          <div className="rounded-3xl border border-indigo-100 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-semibold text-slate-900">Stay Connected</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              <li>LinkedIn /Facebook /Instagram /YouTube</li>
              <li>Monthly Thought Leadership Newsletter</li>
              <li>Quarterly Economic Outlook Webinars</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

