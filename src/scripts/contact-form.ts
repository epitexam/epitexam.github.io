// Logique du formulaire de contact (page /contact).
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

    const nameInput = form.querySelector(
        'input[name="name"]',
    ) as HTMLInputElement | null;
    const emailInput = form.querySelector(
        'input[name="email"]',
    ) as HTMLInputElement | null;
    const honeypot = form.querySelector(
        'input[name="website"]',
    ) as HTMLInputElement | null;
    const privacy = form.querySelector(
        'input[name="privacy"]',
    ) as HTMLInputElement | null;

    const charCountEl = document.getElementById(
        "charCount",
    ) as HTMLElement | null;
    const charCounter = document.querySelector(
        ".char-counter",
    ) as HTMLElement | null;
    const charProgress = document.getElementById(
        "charProgress",
    ) as HTMLElement | null;
    const charProgressTrack = document.getElementById(
        "charProgressTrack",
    ) as HTMLElement | null;
    const submitBtn = document.getElementById(
        "submitBtn",
    ) as HTMLButtonElement | null;
    const submitLabel = document.getElementById(
        "submitLabel",
    ) as HTMLElement | null;
    const submitArrow = document.getElementById(
        "submitArrow",
    ) as SVGElement | null;
    const submitSpinner = document.getElementById(
        "submitSpinner",
    ) as SVGElement | null;
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const messageError = document.getElementById("message-error");
    const privacyError = document.getElementById("privacy-error");

    const showFieldError = (
        errorEl: HTMLElement | null,
        msg: string,
        inputEl?: HTMLElement | null,
    ): void => {
        if (!errorEl) return;
        errorEl.textContent = msg;
        errorEl.hidden = false;
        inputEl?.classList.add("invalid");
        inputEl?.classList.remove("valid");
    };

    const clearFieldError = (
        errorEl: HTMLElement | null,
        inputEl?: HTMLElement | null,
    ): void => {
        if (!errorEl) return;
        errorEl.hidden = true;
        errorEl.textContent = "";
        inputEl?.classList.remove("invalid");
    };

    const markValid = (inputEl: HTMLElement | null): void => {
        inputEl?.classList.add("valid");
        inputEl?.classList.remove("invalid");
    };

    const EMAIL_REGEX =
        /^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/;

    const validateName = (): boolean => {
        const val = nameInput?.value.trim() ?? "";
        if (!val) {
            showFieldError(
                nameError,
                "Veuillez indiquer votre nom.",
                nameInput,
            );
            return false;
        }
        clearFieldError(nameError, nameInput);
        markValid(nameInput);
        return true;
    };

    const validateEmail = (): boolean => {
        const val = emailInput?.value.trim() ?? "";
        if (!val || !EMAIL_REGEX.test(val)) {
            showFieldError(emailError, "Adresse email invalide.", emailInput);
            return false;
        }
        clearFieldError(emailError, emailInput);
        markValid(emailInput);
        return true;
    };

    const validateMessage = (): boolean => {
        const len = textarea.value.trim().length;
        if (len < 20) {
            showFieldError(
                messageError,
                `Encore ${20 - len} caractère${20 - len > 1 ? "s" : ""} minimum.`,
                textarea,
            );
            return false;
        }
        clearFieldError(messageError, textarea);
        markValid(textarea);
        return true;
    };

    const validatePrivacy = (): boolean => {
        if (!privacy?.checked) {
            showFieldError(
                privacyError,
                "Veuillez accepter la politique de confidentialité.",
                null,
            );
            return false;
        }
        clearFieldError(privacyError, null);
        return true;
    };

    nameInput?.addEventListener("blur", () => {
        if (nameInput.value.trim()) validateName();
    });
    emailInput?.addEventListener("blur", () => {
        if (emailInput.value.trim()) validateEmail();
    });
    textarea.addEventListener("blur", () => {
        if (textarea.value.trim()) validateMessage();
    });

    nameInput?.addEventListener("input", () => {
        if (nameInput.classList.contains("invalid")) validateName();
    });
    emailInput?.addEventListener("input", () => {
        if (emailInput.classList.contains("invalid")) validateEmail();
    });
    textarea.addEventListener("input", () => {
        scheduleCount();
        if (textarea.classList.contains("invalid")) validateMessage();
    });

    privacy?.addEventListener("change", () => {
        if (privacy.checked) clearFieldError(privacyError, null);
    });

    let countQueued = false;
    const updateCount = (): void => {
        const len = textarea.value.length;
        const pct = (len / 2000) * 100;

        if (charCountEl) charCountEl.textContent = String(len);

        if (charProgressTrack)
            charProgressTrack.setAttribute(
                "aria-valuenow",
                String(Math.min(len, 2000)),
            );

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

    const setLoading = (loading: boolean): void => {
        if (!submitBtn || !submitLabel || !submitArrow || !submitSpinner)
            return;
        submitBtn.disabled = loading;
        submitLabel.textContent = loading ? "Envoi en cours…" : "Envoyer";
        submitArrow.hidden = loading;
        submitSpinner.hidden = !loading;
    };

    window.addEventListener("pageshow", (e: PageTransitionEvent) => {
        updateCount();
        if (e.persisted) setLoading(false);
    });
    updateCount();

    form.addEventListener("submit", (e: SubmitEvent) => {
        if (honeypot?.value.trim()) {
            e.preventDefault();
            return;
        }

        const nameOk = validateName();
        const emailOk = validateEmail();
        const messageOk = validateMessage();
        const privacyOk = validatePrivacy();

        if (!nameOk || !emailOk || !messageOk || !privacyOk) {
            e.preventDefault();

            if (!nameOk) {
                nameInput?.focus();
                return;
            }
            if (!emailOk) {
                emailInput?.focus();
                return;
            }
            if (!messageOk) {
                textarea.focus();
                return;
            }
            if (!privacyOk) {
                privacy?.focus();
                return;
            }

            return;
        }

        setLoading(true);
    });
};
