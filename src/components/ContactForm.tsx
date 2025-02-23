"use client";

import { useContactForm } from "@/hooks/useContactForm";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

/* interface ContactFormData {
  name: string;
  email: string;
  companyName: string;
  companyWebsite: string;
  message: string;
}
 */
export function ContactForm() {
  const { formState, setFormState, isSubmitting, error, success, handleSubmit } = useContactForm();

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-8 rounded-lg"
    >
      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 rounded-lg text-sm border border-red-200 dark:border-red-800">
          {error}
        </div>
      )}

      {success && (
        <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg border border-green-200 dark:border-green-800">
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="w-5 h-5 flex-shrink-0" />
            <p className="text-sm">{success}</p>
          </div>
        </div>
      )}
      
      <div className="space-y-6">
        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-dark-700 dark:text-gray-400 mb-2"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            required
            className="input"
            placeholder="John Doe"
            value={formState.name}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, name: e.target.value }))
            }
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-medium text-dark-700 dark:text-gray-400 mb-2"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            required
            className="input"
            placeholder="john.doe@example.com"
            value={formState.email}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, email: e.target.value }))
            }
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label
            htmlFor="companyName"
            className="block text-sm font-medium text-dark-700 dark:text-gray-400 mb-2"
          >
            Company Name
          </label>
          <input
            type="text"
            id="companyName"
            name="companyName"
            className="input"
            placeholder="Acme Corp"
            value={formState.companyName}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, companyName: e.target.value }))
            }
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label
            htmlFor="companyWebsite"
            className="block text-sm font-medium text-dark-700 dark:text-gray-400 mb-2"
          >
            Company Website
          </label>
          <input
            type="url"
            id="companyWebsite"
            name="companyWebsite"
            className="input"
            placeholder="https://"
            value={formState.companyWebsite}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, companyWebsite: e.target.value }))
            }
            disabled={isSubmitting}
          />
        </div>

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-medium text-dark-700 dark:text-gray-400 mb-2"
          >
            Message
          </label>
          <textarea
            id="message"
            name="message"
            rows={6}
            required
            className="input resize-none"
            placeholder="I need help with..."
            value={formState.message}
            onChange={(e) =>
              setFormState((prev) => ({ ...prev, message: e.target.value }))
            }
            disabled={isSubmitting}
          />
        </div>
      </div>

      <button
        type="submit"
        className="button w-full disabled:opacity-50 disabled:cursor-not-allowed"
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending..." : "Send Message"}
      </button>
    </form>
  );
} 