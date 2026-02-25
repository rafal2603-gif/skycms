import React, { useState } from "react";
import { motion } from "framer-motion";
import { Eye, EyeOff, Lock, User, Shield, ChevronRight } from "lucide-react";

export default function SkyCMSLogin() {
  const [showPassword, setShowPassword] = useState(false);
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");
  const [isHovered, setIsHovered] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!login.trim()) e.login = "Pole wymagane.";
    if (!password.trim()) e.password = "Pole wymagane.";
    return e;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-light">

      {/* Skip to main content */}
      <a
        href="#login-form"
        className="visually-hidden-focusable p-3 bg-white text-dark fw-bold position-absolute start-0 top-0 z-3 rounded shadow"
      >
        Przejdź do formularza logowania
      </a>

      <div className="flex-grow-1 d-flex flex-column flex-lg-row">

        {/* Left Panel */}
        <div
          aria-hidden="true"
          className="position-relative col-lg-7 d-flex flex-column justify-content-center align-items-center p-4 p-lg-5 overflow-hidden text-white"
          style={{
             minHeight: '280px',
             background: 'linear-gradient(135deg, #0a1e3d, #0f2d5e, #1565C0)'
          }}
        >
          {/* Animated background elements */}
          <div className="position-absolute w-100 h-100 overflow-hidden top-0 start-0">
            <motion.div
              className="position-absolute rounded-circle"
              style={{ top: '-10%', right: '-5%', width: '500px', height: '500px', background: "radial-gradient(circle, rgba(33,150,243,0.15) 0%, transparent 70%)" }}
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.8, 0.5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="position-absolute rounded-circle"
              style={{ bottom: '-15%', left: '-10%', width: '600px', height: '600px', background: "radial-gradient(circle, rgba(30,136,229,0.12) 0%, transparent 70%)" }}
              animate={{ scale: [1.2, 1, 1.2], opacity: [0.3, 0.6, 0.3] }}
              transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.div
              className="position-absolute rounded-circle"
              style={{ top: '40%', left: '20%', width: '300px', height: '300px', background: "radial-gradient(circle, rgba(100,181,246,0.1) 0%, transparent 70%)" }}
              animate={{ y: [-20, 20, -20], x: [-10, 10, -10] }}
              transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
            />
            <div
              className="position-absolute w-100 h-100 top-0 start-0 opacity-25"
              style={{
                backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
                pointerEvents: 'none'
              }}
            />
          </div>

          <div className="position-relative z-1 text-center text-lg-start mw-100" style={{ maxWidth: '500px' }}>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="mb-4 mb-lg-5"
            >
              <div className="d-flex align-items-center justify-content-center justify-content-lg-start mb-2">
                <img
                  src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ed001a7c85f99d3887ec9/1c4aa41f0_skycms-logo.png"
                  alt=""
                  className="h-auto"
                  style={{ height: '5rem' }}
                />
              </div>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="h1 fw-bold text-white mb-3 mb-lg-4 lh-sm"
            >
              Panel administracyjny
              <br />
              <span className="fw-light" style={{ color: '#90caf9' }}>Twojej strony</span>
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.4 }}
              className="lead d-none d-lg-block"
              style={{ color: '#bbdefb' }}
            >
              Zarządzaj treścią, stronami i plikami w prosty i intuicyjny sposób.
              System CMS stworzony z myślą o samorządach i instytucjach publicznych.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.6 }}
              className="d-none d-lg-flex flex-wrap gap-2 mt-5"
            >
              {["Strony WWW", "BIP", "Dostępność WCAG", "Galerie", "Pliki"].map((item, i) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.8 + i * 0.1 }}
                  className="px-3 py-2 rounded-pill small fw-medium text-white border border-white border-opacity-25"
                  style={{ backgroundColor: 'rgba(255,255,255,0.12)' }}
                >
                  {item}
                </motion.span>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Right Panel */}
        <main
          id="main-content"
          className="col-lg-5 d-flex flex-column justify-content-center align-items-center p-4 p-sm-5 bg-white"
        >
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="w-100"
            style={{ maxWidth: '420px' }}
          >
            {/* Heading */}
            <div className="mb-5">
              <div className="d-flex align-items-center gap-2 mb-3">
                <div className="rounded-pill" style={{ height: '4px', width: '32px', background: 'linear-gradient(to right, #1565C0, #42a5f5)' }} aria-hidden="true" />
                <span className="small fw-bold text-uppercase tracking-widest" style={{ color: '#1565C0', letterSpacing: '0.1em' }}>
                  Logowanie
                </span>
              </div>
              <h1 className="h2 fw-bold text-dark mb-2">
                Witaj ponownie
              </h1>
              <p className="text-muted">
                Zaloguj się do panelu administracyjnego SkyCMS
              </p>
            </div>

            {/* Form */}
            <form
              id="login-form"
              onSubmit={handleSubmit}
              className="d-flex flex-column gap-3"
              noValidate
              aria-label="Formularz logowania"
            >
              <div aria-live="polite" aria-atomic="true" className="visually-hidden">
                {Object.values(errors).join(" ")}
              </div>

              {/* Login field */}
              <div className="mb-1">
                <label
                  htmlFor="login-input"
                  className="form-label fw-bold text-secondary small"
                >
                  Login lub e-mail
                  <span className="text-danger ms-1" aria-hidden="true">*</span>
                </label>
                <div className="position-relative">
                  <div className="position-absolute top-50 start-0 translate-middle-y ms-3" aria-hidden="true">
                    <User size={18} className="text-secondary" />
                  </div>
                  <input
                    id="login-input"
                    name="login"
                    type="text"
                    autoComplete="username"
                    required
                    aria-required="true"
                    aria-describedby={errors.login ? "login-error" : undefined}
                    aria-invalid={!!errors.login}
                    value={login}
                    onChange={(e) => {
                      setLogin(e.target.value);
                      if (errors.login) setErrors((prev) => ({ ...prev, login: undefined }));
                    }}
                    placeholder="Wpisz login lub adres e-mail"
                    className={`form-control form-control-lg ps-5 ${errors.login ? "is-invalid" : ""}`}
                    style={{ fontSize: '15px', paddingRight: '1rem', paddingTop: '0.875rem', paddingBottom: '0.875rem' }}
                  />
                  {errors.login && (
                    <div id="login-error" className="invalid-feedback d-block">
                        {errors.login}
                    </div>
                  )}
                </div>
              </div>

              {/* Password field */}
              <div className="mb-1">
                <label
                  htmlFor="password-input"
                  className="form-label fw-bold text-secondary small"
                >
                  Hasło
                  <span className="text-danger ms-1" aria-hidden="true">*</span>
                </label>
                <div className="position-relative">
                    <div className="position-absolute top-50 start-0 translate-middle-y ms-3" aria-hidden="true">
                        <Lock size={18} className="text-secondary" />
                    </div>
                  <input
                    id="password-input"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    aria-required="true"
                    aria-describedby={errors.password ? "password-error" : undefined}
                    aria-invalid={!!errors.password}
                    value={password}
                    onChange={(e) => {
                      setPassword(e.target.value);
                      if (errors.password) setErrors((prev) => ({ ...prev, password: undefined }));
                    }}
                    placeholder="Wpisz hasło"
                    className={`form-control form-control-lg ps-5 pe-5 ${errors.password ? "is-invalid" : ""}`}
                    style={{ fontSize: '15px', paddingTop: '0.875rem', paddingBottom: '0.875rem' }}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Ukryj hasło" : "Pokaż hasło"}
                    aria-pressed={showPassword}
                    className="btn btn-link position-absolute top-50 end-0 translate-middle-y text-secondary text-decoration-none p-0 me-3"
                    style={{ zIndex: 5 }}
                  >
                    {showPassword ? (
                      <EyeOff size={18} aria-hidden="true" />
                    ) : (
                      <Eye size={18} aria-hidden="true" />
                    )}
                  </button>
                  {errors.password && (
                    <div id="password-error" className="invalid-feedback d-block">
                        {errors.password}
                    </div>
                  )}
                </div>
              </div>

              {/* Forgot password */}
              <div className="d-flex justify-content-end">
                <button
                  type="button"
                  className="btn btn-link p-0 text-decoration-underline small fw-medium"
                  style={{ color: '#1565C0', textUnderlineOffset: '2px' }}
                >
                  Nie pamiętam hasła
                </button>
              </div>

              {/* Submit */}
              <motion.button
                type="submit"
                onHoverStart={() => setIsHovered(true)}
                onHoverEnd={() => setIsHovered(false)}
                whileTap={{ scale: 0.98 }}
                className="btn w-100 py-3 text-white fw-semibold rounded-3 shadow d-flex align-items-center justify-content-center gap-2"
                style={{ backgroundColor: '#0f2d5e', fontSize: '15px' }}
              >
                <span>Zaloguj się</span>
                <motion.div
                  animate={{ x: isHovered ? 4 : 0 }}
                  transition={{ duration: 0.2 }}
                  aria-hidden="true"
                >
                  <ChevronRight size={16} />
                </motion.div>
              </motion.button>
            </form>

            {/* Security note */}
            <div className="mt-5 d-flex align-items-start gap-3 p-3 rounded bg-light border">
              <Shield size={20} className="text-success mt-1 flex-shrink-0" aria-hidden="true" />
              <p className="small text-muted mb-0 lh-sm">
                Połączenie jest szyfrowane protokołem SSL.
                Twoje dane logowania są bezpieczne.
              </p>
            </div>
          </motion.div>
        </main>
      </div>

      {/* Footer */}
      <footer className="py-3 px-4 d-flex flex-column flex-sm-row align-items-center justify-content-between gap-2" style={{ backgroundColor: '#0a1e3d' }}>
        <img
          src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/699ed001a7c85f99d3887ec9/1c4aa41f0_skycms-logo.png"
          alt="SkyCMS"
          className="opacity-50"
          style={{ height: '20px', width: 'auto' }}
        />
        <p className="small mb-0" style={{ color: '#bbdefb', fontSize: '0.75rem' }}>
          © {new Date().getFullYear()} NETKONCEPT sp. z o.o.
        </p>
        <a
          href="#"
          className="small text-decoration-underline"
          style={{ color: '#90caf9', fontSize: '0.75rem', textUnderlineOffset: '2px' }}
        >
          Polityka prywatności
        </a>
      </footer>
    </div>
  );
}