"use client";

import { useState } from "react";
import { StitchDivider } from "@/components/shared/stitch-divider";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <section className="bg-charcoal text-warmwhite">
      <div className="container-lux py-24 md:py-28 text-center max-w-2xl mx-auto">
        <p className="eyebrow text-gold mb-3">Blijf op de hoogte</p>
        <h2 className="font-display text-3xl md:text-4xl mb-4">
          Als eerste op de hoogte van nieuwe collecties
        </h2>
        <StitchDivider className="mx-auto mb-8" />
        {submitted ? (
          <p className="text-warmwhite/80">
            Bedankt voor je inschrijving — je ontvangt binnenkort onze mooiste inspiratie.
          </p>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              setSubmitted(true);
            }}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <label htmlFor="newsletter-email" className="sr-only">
              E-mailadres
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="Jouw e-mailadres"
              className="flex-1 bg-transparent border border-warmwhite/30 rounded-sm px-4 py-3 text-sm placeholder:text-warmwhite/50 focus:outline-none focus:border-gold"
            />
            <button
              type="submit"
              className="bg-gold text-charcoal px-6 py-3 text-sm tracking-wide rounded-sm hover:bg-warmwhite transition-colors"
            >
              Aanmelden
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
