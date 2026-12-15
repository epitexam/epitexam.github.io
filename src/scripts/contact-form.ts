// Logique du formulaire de contact (page /contact).

const REQUIRED_MESSAGES: Record<string, string> = {
    name: "Veuillez indiquer votre nom.",
    email: "Veuillez indiquer votre email.",
    message: "Veuillez écrire un message.",
    privacy: "Veuillez accepter la politique de confidentialité.",
};

/** Message affiché sous un champ, dérivé de son état de validité natif. */
const messageFor = (field: HTMLInputElement | HTMLTextAreaElement): string => {
    const validity = field.validity;
    if (validity.valueMissing) {
        return REQUIRED_MESSAGES[field.id] ?? "Ce champ est requis.";
    }
    if (validity.typeMismatch) return "Adresse email invalide.";
    if (validity.tooShort) {
        const missing = field.minLength - field.value.trim().length;
        return `Encore ${missing} caractère${missing > 1 ? "s" : ""} minimum.`;
    }
    if (validity.tooLong) return "Ce texte est trop long.";
    if (validity.patternMismatch) return "Format invalide.";
    return field.validationMessage;
};

/** Valide un champ avec l'API native et met à jour son message d'erreur. */
const validate = (field: HTMLInputElement | HTMLTextAreaElement): boolean => {
    const error = document.getElementById(`${field.id}-error`);
    const valid = field.checkValidity();

    field.setAttribute("aria-invalid", String(!valid));

    if (error) {
        error.textContent = valid ? "" : messageFor(field);
        error.hidden = valid;
    }

    return valid;
};

export const initContactForm = (): void => {
    const form = document.getElementById(
        "contactForm",
    ) as HTMLFormElement | null;
    const textarea = document.getElementById(
        "message",
    ) as HTMLTextAreaElement | null;

    if (!form || !textarea) return;

    // La validation native reste active sans JavaScript ; le script
    // la désactive pour afficher ses propres messages inline.
    form.noValidate = true;

    const fields = ["name", "email", "message", "privacy"]
        .map((id) => document.getElementById(id))
        .filter(
            (field): field is HTMLInputElement | HTMLTextAreaElement =>
                field !== null,
        );

    const charCountEl = document.getElementById("charCount");
    const charCounter = document.querySelector(
        ".char-counter",
    ) as HTMLElement | null;
    const charProgress = document.getElementById(
        "charProgress",
    ) as HTMLElement | null;
    const charProgressTrack = document.getElementById("charProgressTrack");
    const submitBtn = document.getElementById(
        "submitBtn",
    ) as HTMLButtonElement | null;
    const submitLabel = document.getElementById("submitLabel");
    const submitArrow = document.getElementById("submitArrow") as SVGElement | null;
    const submitSpinner = document.getElementById(
        "submitSpinner",
    ) as HTMLElement | null;

    let countQueued = false;

    const updateCount = (): void => {
        const len = textarea.value.length;
        const pct = (len / 2000) * 100;

        if (charCountEl) charCountEl.textContent = String(len);

        if (charProgressTrack) {
            charProgressTrack.setAttribute(
                "aria-valuenow",
                String(Math.min(len, 2000)),
            );
        }

        if (charCounter) {
            charCounter.classList.toggle(
                "near-limit",
                len > 1800 && len < 2000,
            );
            charCounter.classList.toggle("at-limit", len >= 2000);
        }

        if (charProgress) {
            charProgress.style.setProperty(
                "--progress",
                String(Math.min(pct, 100) / 100),
            );
            charProgress.classList.toggle(
                "near-limit",
                len > 1800 && len < 2000,
            );
            charProgress.classList.toggle("at-limit", len >= 2000);
        }

        countQueued = false;
    };

    const scheduleCount = (): void => {
        if (countQueued) return;
        countQueued = true;
        requestAnimationFrame(updateCount);
    };

    const isInvalid = (
        field: HTMLInputElement | HTMLTextAreaElement,
    ): boolean => field.getAttribute("aria-invalid") === "true";

    for (const field of fields) {
        field.addEventListener("blur", () => {
            const filled =
                field.type === "checkbox"
                    ? (field as HTMLInputElement).checked
                    : field.value.trim() !== "";
            if (filled) validate(field);
        });

        field.addEventListener("input", () => {
            if (field === textarea) scheduleCount();
            if (isInvalid(field)) validate(field);
        });
    }

    const setLoading = (loading: boolean): void => {
        form.setAttribute("aria-busy", String(loading));

        if (!submitBtn || !submitLabel || !submitArrow || !submitSpinner) {
            return;
        }
        submitBtn.disabled = loading;
        submitLabel.textContent = loading ? "Envoi en cours…" : "Envoyer";

        // SVGElement n'a pas la propriété IDL `hidden` : une affectation
        // `svg.hidden = true` créerait un simple expando sans effet visuel.
        const setHidden = (element: Element, hidden: boolean): void => {
            if (hidden) element.setAttribute("hidden", "");
            else element.removeAttribute("hidden");
        };
        setHidden(submitArrow, loading);
        setHidden(submitSpinner, !loading);
    };

    window.addEventListener("pageshow", (event: PageTransitionEvent) => {
        updateCount();
        if (event.persisted) setLoading(false);
    });
    updateCount();

    form.addEventListener("submit", (event: SubmitEvent) => {
        const results = fields.map((field) => ({
            field,
            valid: validate(field),
        }));
        const firstInvalid = results.find((result) => !result.valid)?.field;

        if (firstInvalid) {
            event.preventDefault();
            firstInvalid.focus();
            return;
        }

        setLoading(true);
    });
};
