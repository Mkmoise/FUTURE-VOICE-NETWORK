"use client";

import { useRef, useState } from "react";
import styles from "./page.module.css";
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  country: "",
  area: "",
  otherArea: "",
  availability: "",
  skills: "",
  motivation: "",
  consent: false,
};

const areas = [
  "Academic Support",
  "Mentorship",
  "Events and Activities",
  "Communication and Digital Support",
  "Other",
];

const availabilityOptions = [
  "Full-time",
  "Part-time",
  "Weekends",
  "Flexible",
];

export default function VolunteerApplication() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState(initialForm);
  const [showPreview, setShowPreview] = useState(false);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [applicationId, setApplicationId] = useState("");
  const submissionLock = useRef(false);

  function updateField(event) {
    const { name, value, type, checked } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: type === "checkbox" ? checked : value,
    }));

    setError("");
  }

  function nextStep() {
    if (step === 1) {
      if (
        !form.fullName.trim() ||
        !form.email.trim() ||
        !form.phone.trim() ||
        !form.country.trim()
      ) {
        setError("Please complete all personal information fields.");
        return;
      }
    }

    if (step === 2) {
      if (
        !form.area ||
        (form.area === "Other" && !form.otherArea.trim()) ||
        !form.availability ||
        !form.skills.trim()
      ) {
        setError("Please complete all volunteer interest fields.");
        return;
      }
    }

    setError("");
    setStep((previous) => previous + 1);
  }

  function previousStep() {
    setError("");
    setStep((previous) => previous - 1);
  }

  function previewApplication(event) {
    event.preventDefault();

    if (!form.motivation.trim() || !form.consent) {
      setError(
        "Please explain your motivation and accept the privacy statement."
      );
      return;
    }

    setError("");
    setShowPreview(true);
  }

  async function submitApplication() {

    if (submissionLock.current) return;
    submissionLock.current = true;

    setIsSubmitting(true);
    setError("");

    try {
      const response = await fetch(`${API_URL}/api/volunteers`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.message || "Unable to submit your application."
        );
      }

      if (!result.applicationId) {
        throw new Error("The server did not return an application reference.");
      }

      setApplicationId(result.applicationId);
    } catch (err) {
      setError(
        err.message || "Something went wrong. Please try again."
      );
    } finally {
      submissionLock.current = false;
      setIsSubmitting(false);
    }
  }

  function editApplication() {
    setShowPreview(false);
    setStep(1);
  }

  return (
    <section className={styles.application} id="volunteer-application">
      <div className={styles.applicationHeader}>
        <span className={styles.applicationEyebrow}>
          TAKE THE NEXT STEP
        </span>

        <h2>Volunteer Application</h2>

        <p>
          Thank you for your interest in supporting Future Voice Network.
          Complete the form below to tell us more about yourself and how
          you would like to contribute.
        </p>
      </div>

      <div className={styles.applicationCard}>
        <div className={styles.applicationProgress}>
          {[1, 2, 3].map((number) => (
            <div
              key={number}
              className={`${styles.progressStep} ${step >= number ? styles.progressActive : ""
                }`}
            >
              <span>{number}</span>
              <small>
                {number === 1
                  ? "Personal details"
                  : number === 2
                    ? "Your interests"
                    : "Motivation"}
              </small>
            </div>
          ))}
        </div>

        {showPreview ? (
          <div className={styles.applicationNotice}>
            {applicationId ? (
              <>
                <h3>Application submitted successfully!</h3>

                <p>
                  Thank you for volunteering with Future Voice Network.
                  Your application has been received and saved successfully.
                  Our team will review your application.
                </p>

                <p>
                  <strong>Application reference:</strong> {applicationId}
                </p>
              </>
            ) : (
              <>
                <h3>Review your application</h3>

                <p>
                  You have completed all three steps. Please submit your
                  application when you are ready.
                </p>

                {error && (
                  <p className={styles.formError} role="alert">
                    {error}
                  </p>
                )}

                <div className={styles.formActions}>
                  <button
                    type="button"
                    className={styles.secondaryButton}
                    onClick={editApplication}
                    disabled={isSubmitting}
                  >
                    Edit application
                  </button>

                  <button
                    type="button"
                    className={styles.primaryButton}
                    onClick={submitApplication}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Submitting..." : "Submit application"}
                  </button>
                </div>
              </>
            )}
          </div>
        ) : (
          <form
            className={styles.applicationForm}
            onSubmit={previewApplication}
          >
            {step === 1 && (
              <div className={styles.formStep}>
                <h3>Personal information</h3>
                <p>First, tell us a little about yourself.</p>

                <label>
                  Full name
                  <input
                    type="text"
                    name="fullName"
                    value={form.fullName}
                    onChange={updateField}
                    placeholder="Enter your full name"
                    maxlength={100}
                    required
                  />
                </label>

                <label>
                  Email address
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={updateField}
                    placeholder="Enter your email address"
                    maxlength={254}
                    required
                  />
                </label>

                <label>
                  Phone number
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={updateField}
                    placeholder="Enter your phone number"
                    maxlength={30}
                    required
                  />
                </label>

                <label>
                  Country of residence
                  <input
                    type="text"
                    name="country"
                    value={form.country}
                    onChange={updateField}
                    placeholder="Enter your country"
                    maxlength={100}
                    required
                  />
                </label>
              </div>
            )}

            {step === 2 && (
              <div className={styles.formStep}>
                <h3>Your volunteer interests</h3>
                <p>Tell us where and when you would like to contribute.</p>

                <label>
                  Preferred area of contribution
                  <select
                    name="area"
                    value={form.area}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select an area</option>
                    {areas.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </label>

                {form.area === "Other" && (
                  <label>
                    Please specify your preferred area
                    <input
                      type="text"
                      name="otherArea"
                      value={form.otherArea}
                      onChange={updateField}
                      placeholder="Describe how you would like to help"
                      maxlength={100}
                      required
                    />
                  </label>
                )}

                <label>
                  Your availability
                  <select
                    name="availability"
                    value={form.availability}
                    onChange={updateField}
                    required
                  >
                    <option value="">Select your availability</option>
                    {availabilityOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Skills and experience
                  <textarea
                    name="skills"
                    value={form.skills}
                    onChange={updateField}
                    placeholder="Tell us about your skills, experience or relevant interests..."
                    rows={5}
                    maxlength={1000}
                    required
                  />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className={styles.formStep}>
                <h3>Your motivation</h3>
                <p>
                  Help us understand why you would like to volunteer with FVN.
                </p>

                <label>
                  Why would you like to volunteer with Future Voice Network?
                  <textarea
                    name="motivation"
                    value={form.motivation}
                    onChange={updateField}
                    placeholder="Tell us what motivates you to contribute..."
                    rows={6}
                    maxlength={2000}
                    required
                  />
                </label>

                <label className={styles.consentLabel}>
                  <input
                    type="checkbox"
                    name="consent"
                    checked={form.consent}
                    onChange={updateField}
                    required
                  />
                  <span>
                    I agree that Future Voice Network may use the information
                    I provide to review and respond to my volunteer application.
                  </span>
                </label>
              </div>
            )}

            {error && (
              <p className={styles.formError} role="alert">
                {error}
              </p>
            )}

            <div className={styles.formActions}>
              {step > 1 && (
                <button
                  type="button"
                  className={styles.secondaryButton}
                  onClick={previousStep}
                >
                  Back
                </button>
              )}

              {step < 3 ? (
                <button
                  type="button"
                  className={styles.primaryButton}
                  onClick={nextStep}
                >
                  Continue
                </button>
              ) : (
                <button
                  type="submit"
                  className={styles.primaryButton}
                >
                  Preview application
                </button>
              )}
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
