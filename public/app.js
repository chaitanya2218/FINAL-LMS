let currentUserId = null; // declare this at top of file
(function () {
  'use strict';

  var React = window.React;
  var ReactDOM = window.ReactDOM;
  var useState = React.useState;
  var useEffect = React.useEffect;
  var useRef = React.useRef;
  

  function uid(prefix) {
    if (prefix === void 0) { prefix = 'id'; }
    return prefix + '_' + Math.random().toString(36).slice(2, 9);
  }

  // ===== In-memory data store (replaces localStorage) =====
var DB = {
  users: [],
  courses: [
    {
      id: uid('course'),
      slug: 'python',
      name: 'Python for Professionals',
      difficulty: 'Beginner to Intermediate',
      duration: '6 weeks',
      description: 'A practical, hands-on Python course covering fundamentals, data handling, and real-world scripting.',
      modules: Array.from({ length: 12 }).map(function (_, i) {
        return { id: uid('m'), title: "Module-" + (i + 1), video: null };
      })
    },
    {
      id: uid('course'),
      slug: 'java',
      name: 'Java Mastery',
      difficulty: 'Intermediate',
      duration: '8 weeks',
      description: 'Comprehensive Java course focusing on OOP, collections, concurrency, and building real applications.',
      modules: Array.from({ length: 12 }).map(function (_, i) {
        return { id: uid('m'), title: "Module-" + (i + 1), video: null };
      })
    }
  ],
  enrolls: [],
  progress: {}
};


  function useToast() {
    var _a = useState([]), toasts = _a[0], setToasts = _a[1];
    function push(text, timeout) {
      if (timeout === void 0) { timeout = 3000; }
      var id = uid('t');
      setToasts(function (t) { return t.concat([{ id: id, text: text }]); });
      setTimeout(function () { return setToasts(function (t) { return t.filter(function (x) { return x.id !== id; }); }); }, timeout);
    }
    return { toasts: toasts, push: push };
  }

function NavBar(props) {
  var route = props.route, setRoute = props.setRoute, user = props.user, onLogout = props.onLogout, onBack = props.onBack, canGoBack = props.canGoBack, progressPercent = props.progressPercent, onGetCertificate = props.onGetCertificate;
  var hamOpenState = React.useState(false), hamOpen = hamOpenState[0], setHamOpen = hamOpenState[1];
  function showToast(message) {
  var toast = document.createElement('div');
  toast.className = 'simple-toast';
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(function () { toast.remove(); }, 3000);
}

  React.useEffect(function () {
    setHamOpen(false);
  }, [route]);

  return React.createElement("div", { className: "navbar" },
    React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12 } },
      canGoBack && React.createElement("button", { className: "back-btn", onClick: function () { return onBack ? onBack() : setRoute('dashboard'); }, title: "Back" },
        React.createElement("svg", { viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
          React.createElement("path", { d: "M15 18L9 12L15 6", stroke: "#0b5cff", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round" })
        )
      ),
      React.createElement("div", { className: "brand" },
        React.createElement("div", { className: "logo" }, "CTA"),
        React.createElement("div", null,
          React.createElement("div", { style: { fontWeight: 800, fontSize: 16 } }, "CTA Learning"),
          React.createElement("div", { style: { fontSize: 12, color: '#6b7280' } }, "Chaitanya Tech Academy"),
          React.createElement("div", { style: { fontSize: 12, color: '#6b7280' } }, "Professional training for modern teams")
        )
      )
    ),

    React.createElement("div", { className: "nav-links" },
      React.createElement("button", { className: route === 'dashboard' ? 'active' : '', onClick: function () { return setRoute('dashboard'); } }, "Home"),
      React.createElement("button", { className: route === 'courses' ? 'active' : '', onClick: function () { return setRoute('courses'); } }, "Courses"),
      React.createElement("button", { className: route === 'about' ? 'active' : '', onClick: function () { return setRoute('about'); } }, "About Us"),
      !user && React.createElement("button", { className: route === 'auth' ? 'active' : '', onClick: function () { return setRoute('auth'); } }, "Register / Login"),

      user && React.createElement("div", { style: { position: 'relative' } },
        React.createElement("span", {
          className: "ham-menu" + (hamOpen ? " open" : ""),
          onClick: function () { return setHamOpen(!hamOpen); },
          title: hamOpen ? "Close menu" : "Open menu",
          role: "button",
          tabIndex: 0
        }),
        hamOpen && React.createElement("div", { className: "ham-panel" },
          React.createElement("div", { className: "row" },
            React.createElement("div", { className: "label" }, "Name"),
            React.createElement("div", { className: "value" }, user.name)
          ),
          React.createElement("div", { className: "row" },
            React.createElement("div", { className: "label" }, "Progress"),
            React.createElement("div", { className: "value" }, (typeof progressPercent === 'number' ? progressPercent : 0) + "%")
          ),
          React.createElement("div", { className: "row" },
            React.createElement("div", { className: "label" }, "Certificate"),
            React.createElement("div", null,
React.createElement("button", {
  className: "btn",
  onClick: function () {
    var completed = typeof progressPercent === 'number' && progressPercent >= 100;
    if (!completed) {
      // show toast instead of alert
      showToast('Please complete the course to receive your certificate.');
      return;
    }
    setHamOpen(false);
    setRoute && setRoute('certificate');
    if (typeof onGetCertificate === 'function') {
      try { onGetCertificate(); } catch (e) { /* ignore callback errors */ }
    }
  }
}, "Get Certificate")            )
          ),
          React.createElement("div", { className: "row" },
            React.createElement("div", { className: "label" }, "Account"),
            React.createElement("div", null,
              React.createElement("button", { className: "btn secondary", onClick: function () { onLogout(); setHamOpen(false); } }, "Logout")
            )
          )
        )
      )
    )
  );
}

function Hero(props) {
  var onEnrollClick = props.onEnrollClick || function () { alert('Get Started'); };
  var onRegisterClick = props.onRegisterClick || onEnrollClick;
  var user = props.user;

  return React.createElement("section", { className: "hero hero-pro hero-upgraded", role: "region", "aria-label": "Hero" },
    // left column (headline + subhead + features)
    React.createElement("div", { className: "hero-left" },
      React.createElement("div", { className: "hero-title" },
        React.createElement("h1", null, "Learn. Apply. Advance."),
        React.createElement("div", { style: { color: '#6b7280', fontSize: 15, marginTop: 6 } }, "Practical courses designed for professionals and teams")
      ),
      React.createElement("div", { className: "hero-sub" }, "Build job-ready skills with hands-on lessons, real-world projects, and certificates employers trust."),
      React.createElement("div", { className: "hero-features" },
        React.createElement("div", { className: "feature" },
          React.createElement("strong", null, "📚Hands-on"),
          React.createElement("div", { className: "small" }, "Projects and labs")
        ),
        React.createElement("div", { className: "feature" },
          React.createElement("strong", null, "🏢Industry-ready"),
          React.createElement("div", { className: "small" }, "Curriculum by experts")
        ),
        React.createElement("div", { className: "feature" },
          React.createElement("strong", null, "✅Verified"),
          React.createElement("div", { className: "small" }, "Certificate on completion")
        )
      )
    ),
    // centered CTA (absolute-centered inside hero)
    !user && React.createElement("div", { className: "hero-center-cta" },
      React.createElement("button", {
        className: "btn register-center",
        onClick: onRegisterClick,
        "aria-label": "Click here to register"
      }, "Click here to register")
    ),
    // right column (upgraded SVG illustration)
    React.createElement("div", { className: "hero-right" },
      React.createElement("div", { className: "hero-illustration" },
        React.createElement("svg", {
          viewBox: "0 0 900 560",
          xmlns: "http://www.w3.org/2000/svg",
          preserveAspectRatio: "xMidYMid meet",
          style: { width: '410px', height: '700px', display: 'block', minWidth:410 , marginRight:10},
          "aria-hidden": "true"
        },

          // gradients and defs
          React.createElement("defs", null,
            React.createElement("linearGradient", { id: "lg1", x1: "0", x2: "1" },
              React.createElement("stop", { offset: "0", stopColor: "#0b5cff" }),
              React.createElement("stop", { offset: "1", stopColor: "#0b8cff" })
            ),
            React.createElement("linearGradient", { id: "lg2", x1: "0", x2: "1" },
              React.createElement("stop", { offset: "0", stopColor: "#ffd166" }),
              React.createElement("stop", { offset: "1", stopColor: "#ff7b7b" })
            ),
            React.createElement("radialGradient", { id: "rg1", cx: "50%", cy: "30%", r: "60%" },
              React.createElement("stop", { offset: "0", stopColor: "#ffffff", stopOpacity: "0.9" }),
              React.createElement("stop", { offset: "1", stopColor: "#e6f0ff", stopOpacity: "0.0" })
            )
          ),

          // soft background card
          React.createElement("rect", { x: "12", y: "12", width: "876", height: "536", rx: "20", fill: "url(#rg1)", stroke: "rgba(11,92,255,0.04)" }),

          // layered abstract shapes
          React.createElement("g", { transform: "translate(40,28)" },
            React.createElement("ellipse", { cx: "120", cy: "80", rx: "96", ry: "56", fill: "url(#lg1)", opacity: "0.10" }),
            React.createElement("ellipse", { cx: "520", cy: "40", rx: "140", ry: "72", fill: "#eaf4ff", opacity: "0.9" }),
            React.createElement("rect", { x: "320", y: "120", width: "420", height: "220", rx: "14", fill: "#fff", stroke: "rgba(11,92,255,0.06)" }),

            // small cards inside illustration
            React.createElement("g", { transform: "translate(16,16)" },
              React.createElement("rect", { x: "0", y: "0", width: "220", height: "120", rx: "10", fill: "#f1f8ff" }),
              React.createElement("rect", { x: "240", y: "0", width: "160", height: "120", rx: "10", fill: "#fff" }),
              React.createElement("rect", { x: "420", y: "0", width: "220", height: "120", rx: "10", fill: "#fff" })
            ),

            // stylized certificate icon (top-right)
            React.createElement("g", { transform: "translate(620,18)" },
              React.createElement("rect", { x: "0", y: "0", width: "160", height: "100", rx: "8", fill: "url(#lg2)", opacity: "0.95" }),
              React.createElement("rect", { x: "12", y: "12", width: "136", height: "20", rx: "6", fill: "#fff", opacity: "0.9" }),
              React.createElement("rect", { x: "12", y: "40", width: "96", height: "12", rx: "6", fill: "#fff", opacity: "0.85" }),
              React.createElement("circle", { cx: "124", cy: "72", r: "14", fill: "#fff" }),
              React.createElement("path", { d: "M116 68l6 6 10-10", stroke: "#0b5cff", strokeWidth: "3", fill: "none", strokeLinecap: "round", strokeLinejoin: "round" })
            ),

            // stylized people silhouettes (left cluster)
            React.createElement("g", { transform: "translate(40,160)" },
              React.createElement("circle", { cx: "40", cy: "40", r: "28", fill: "#0b5cff", opacity: "0.12" }),
              React.createElement("rect", { x: "80", y: "8", width: "120", height: "64", rx: "8", fill: "#fff", stroke: "rgba(11,92,255,0.04)" }),
              React.createElement("g", { transform: "translate(92,20)" },
                React.createElement("circle", { cx: "20", cy: "12", r: "12", fill: "#0b5cff", opacity: "0.14" }),
                React.createElement("rect", { x: "44", y: "6", width: "56", height: "10", rx: "6", fill: "#e6f0ff" })
              )
            ),

            // decorative curved path
            React.createElement("path", { d: "M0 360 C120 300, 360 420, 540 360 S820 300, 900 360", stroke: "rgba(11,92,255,0.06)", strokeWidth: "10", fill: "none", strokeLinecap: "round" })
          ),

          // footer caption
          React.createElement("text", { x: "48", y: "520", fill: "#6b7280", fontSize: "36", fontFamily: "Arial, sans-serif" }, "Professional learning for modern teams")
        )
      )
    )
  );
}

  function Footer() {
    return React.createElement("div", { className: "footer" },
      React.createElement("div", null,
        React.createElement("div", { style: { fontWeight: 800 } }, "CTA Learning"),
        React.createElement("div", { style: { color: '#6b7280', fontSize: 13 } }, "Empowering learners and teams")
      ),
      React.createElement("div", { style: { display: 'flex', gap: 12, alignItems: 'center' } },
        React.createElement("div", { style: { fontSize: 13, color: '#6b7280' } }, "\u00A9 CTA 2026"),
        React.createElement("div", { style: { fontSize: 13, color: '#6b7280' } }, "Privacy"),
        React.createElement("div", { style: { fontSize: 13, color: '#6b7280' } }, "Terms")
      )
    );
  }

  function CoursesList(props) {
  var courses = props.courses, onAddCourse = props.onAddCourse, onOpenCourse = props.onOpenCourse, onEnrollClick = props.onEnrollClick, enrolledMap = props.enrolledMap, user = props.user;
  return React.createElement("div", { style: { display: 'flex', gap: 18, alignItems: 'flex-start' } },
    React.createElement("div", { className: "courses-wrap" }, courses.map(function (c) {
      return React.createElement("div", { className: "course-card", key: c.id },
        React.createElement("div", { className: "title" },
          React.createElement("div", { className: "course-badge" }, c.slug.slice(0, 2).toUpperCase()),
          React.createElement("div", null,
            React.createElement("div", { style: { fontWeight: 800, fontSize: 16 } }, c.name),
            React.createElement("div", { className: "course-meta" }, c.difficulty + " \u00B7 " + c.duration)
          )
        ),
        React.createElement("div", { className: "course-desc" }, c.description),
        React.createElement("div", { className: "course-actions" },
          !enrolledMap[c.id] && React.createElement("button", { className: "btn", onClick: function () { return onEnrollClick(c); } }, "Enroll"),
          enrolledMap[c.id] && React.createElement("button", { className: "btn", onClick: function () { return onOpenCourse(c); } }, "Open Course")
        )
      );
    }),
      user && React.createElement("div", { className: "add-card", onClick: onAddCourse },
        React.createElement("div", { style: { textAlign: 'center' } },
          React.createElement("div", { style: { fontSize: 22, fontWeight: 800 } }, "+"),
          React.createElement("div", { style: { fontWeight: 700 } }, "Add Course")
        )
      )
      
    )
    
  );

}


  function AuthPanel(props) {
    var onRegister = props.onRegister, onLogin = props.onLogin;
    var _a = useState('register'), mode = _a[0], setMode = _a[1];
    var _b = useState(''), email = _b[0], setEmail = _b[1];
    var _c = useState(''), name = _c[0], setName = _c[1];
    var _d = useState(''), pin = _d[0], setPin = _d[1];
    function submit(e) {
      e.preventDefault();
      if (mode === 'register') {
        onRegister({ email: email, name: name, pin: pin });
      }
      else {
        onLogin({ email: email, pin: pin });
      }
    }
    return React.createElement("div", { className: "form-wrap" },
      React.createElement("div", { style: { fontWeight: 800, fontSize: 18 } }, mode === 'register' ? 'Student Enrollment' : 'Login'),
      React.createElement("form", { onSubmit: submit, style: { display: 'flex', flexDirection: 'column', gap: 12 } },
        mode === 'register' && React.createElement("div", { className: "input" },
          React.createElement("label", null, "Email"),
          React.createElement("input", { required: true, type: "email", value: email, onChange: function (e) { return setEmail(e.target.value); }, autoComplete: "off" })
        ),
        mode === 'register' && React.createElement("div", { className: "input" },
          React.createElement("label", null, "Full name (will appear on certificate)"),
          React.createElement("input", { required: true, type: "text", value: name, onChange: function (e) { return setName(e.target.value); }, autoComplete: "off" })
        ),
        mode === 'register' && React.createElement("div", { className: "input" },
          React.createElement("label", null, "Create PIN"),
          React.createElement("input", { required: true, type: "password", value: pin, onChange: function (e) { return setPin(e.target.value); }, autoComplete: "off" })
        ),
        mode === 'login' && React.createElement("div", { className: "input" },
          React.createElement("label", null, "Email"),
          React.createElement("input", { required: true, type: "email", value: email, onChange: function (e) { return setEmail(e.target.value); }, autoComplete: "off" })
        ),
        mode === 'login' && React.createElement("div", { className: "input" },
          React.createElement("label", null, "PIN"),
          React.createElement("input", { required: true, type: "password", value: pin, onChange: function (e) { return setPin(e.target.value); }, autoComplete: "off" })
        ),
        React.createElement("div", { style: { display: 'flex', gap: 8, alignItems: 'center' } },
          React.createElement("button", { className: "btn", type: "submit" }, mode === 'register' ? 'Submit' : 'Login'),
          React.createElement("div", { style: { marginLeft: 'auto', fontSize: 13, color: '#6b7280' } },
            mode === 'register' ? React.createElement("span", null, "Already registered? ", React.createElement("span", { className: "link", onClick: function () { return setMode('login'); } }, "Login")) : React.createElement("span", null, "New here? ", React.createElement("span", { className: "link", onClick: function () { return setMode('register'); } }, "Register"))
          )
        )
      )
    );
  }
  

function CourseDetail(props) {
  var course = props.course,
      user = props.user,
      progressMap = props.progressMap,
      onUploadVideo = props.onUploadVideo,
      onDeleteVideo = props.onDeleteVideo,
      onMarkComplete = props.onMarkComplete,
      onGetCertificate = props.onGetCertificate,
      onLogout = props.onLogout,
      onBack = props.onBack;

  var _a = useState(null), openDropdownId = _a[0], setOpenDropdownId = _a[1];
  var _b = useState({}), videoSrcMap = _b[0], setVideoSrcMap = _b[1];
  var _c = useState({}), fileNames = _c[0], setFileNames = _c[1];
  var _d = useState({}), uploading = _d[0], setUploading = _d[1];
  var dropdownRef = useRef(null);

  useEffect(function () {
    var map = {};
    course.modules.forEach(function (m) {
      if (m.video)
        map[m.id] = m.video;
    });
    setVideoSrcMap(map);
  }, [course]);

  // Close dropdown when clicking outside or pressing Escape
  useEffect(function () {
    function onDocClick(e) {
      if (!dropdownRef.current) return;
      if (!dropdownRef.current.contains(e.target)) {
        setOpenDropdownId(null);
      }
    }
    function onKey(e) {
      if (e.key === 'Escape') {
        setOpenDropdownId(null);
      }
    }
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKey);
    return function () {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, [dropdownRef]);

  function handleFile(moduleId, file) {
    setFileNames(function (f) {
      var copy = Object.assign({}, f);
      copy[moduleId] = file.name;
      return copy;
    });
    setUploading(function (u) {
      var copy = Object.assign({}, u);
      copy[moduleId] = true;
      return copy;
    });

    try {
      var url = URL.createObjectURL(file);
      onUploadVideo(course.id, moduleId, { name: file.name, url: url });
    }
    catch (e) {
      onUploadVideo(course.id, moduleId, { name: file.name, url: '' });
    }

    // simulate quick upload completion then close panel
    setTimeout(function () {
      setUploading(function (u) {
        var copy = Object.assign({}, u);
        copy[moduleId] = false;
        return copy;
      });
      setOpenDropdownId(null);
    }, 600);
  }

  function percent() {
    var total = course.modules.length;
    var done = course.modules.filter(function (m) { return progressMap[course.id] && progressMap[course.id][m.id]; }).length;
    return Math.round((done / total) * 100);
  }

  return React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: 12 } },
    /* backdrop: shown when any dropdown is open to dim page and prevent layout shift */
    openDropdownId !== null && React.createElement("div", {
      className: "dropdown-backdrop",
      onClick: function () { return setOpenDropdownId(null); }
    }),

    React.createElement("div", { className: "course-header" },
      React.createElement("div", { style: { display: 'flex', alignItems: 'center', gap: 12, flex: 1 } },
        React.createElement("div", { className: "course-title" }, course.name)
      ),
      React.createElement("div", { className: "user-panel" },
        React.createElement("div", { style: { textAlign: 'right' } },
          React.createElement("div", { style: { fontWeight: 800 } }, user.name),
          React.createElement("div", { style: { color: '#6b7280', fontSize: 13 } }, percent() + "% completed")
        )
      )
    ),

    React.createElement("div", { style: { display: 'flex', gap: 18, alignItems: 'flex-start' } },
      /* modules column */
      React.createElement("div", { style: { flex: 1 } },
        React.createElement("div", { className: "modules" }, course.modules.map(function (m, idx) {
          return React.createElement("div", { className: "module", key: m.id, style: { position: 'relative' } },
            React.createElement("div", { className: "left" },
              React.createElement("div", { style: { width: 36, height: 36, borderRadius: 8, background: '#eef2ff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 } }, idx + 1),
              React.createElement("div", null,
                React.createElement("div", { className: "m-title" }, m.title),
                React.createElement("div", { className: "small" }, m.video ? m.video.name : (fileNames[m.id] || 'No video uploaded'))
              )
            ),
            React.createElement("div", { className: "right" },
              React.createElement("div", { style: { display: 'flex', gap: 8, alignItems: 'center' } },
React.createElement("button", {
  className: "btn icon-play",
  onClick: function () {
  if (!m.video) {
    setOpenDropdownId("NO_VIDEO_" + m.id);
    return;
  }
  setOpenDropdownId(openDropdownId === m.id ? null : m.id);
},

  title: "Module actions",
  "aria-label": "Open module actions"
},
  React.createElement("span", { className: "play-emoji", "aria-hidden": "true" }, "▶️")
),                React.createElement("button", { className: "btn", onClick: function () {
                    if (m.video) {
                      onMarkComplete(course.id, m.id);
                    }
                    else {
                      setOpenDropdownId(m.id);
                    }
                  } }, m.video ? 'Play / Mark Complete' : 'Upload Video')
              ),
openDropdownId === "NO_VIDEO_" + m.id &&
React.createElement(
  "div",
  {
    className: "dropdown panel anchored",
    style: { padding: 16, minWidth: 260 }
  },

  /* close (X) button */
  React.createElement(
    "div",
    { style: { display: "flex", justifyContent: "flex-end" } },
    React.createElement(
      "button",
      {
        className: "close-btn",
        onClick: function () { setOpenDropdownId(null); },
        title: "Close"
      },
      "✕"
    )
  ),

  /* message */
  React.createElement(
    "div",
    {
      style: {
        fontWeight: 600,
        color: "#6b7280",
        textAlign: "center",
        paddingTop: 8
      }
    },
    "No video uploaded yet"
  )
),



              /* dropdown: absolutely positioned inside the module (right side) */
              openDropdownId === m.id && React.createElement("div", {
                className: "dropdown panel anchored",
                ref: dropdownRef,
                role: "dialog",
                "aria-label": "Upload or preview video"
              },
                React.createElement("div", { style: { display: 'flex', justifyContent: 'flex-end' } },
                  React.createElement("button", { className: "close-btn", onClick: function () { return setOpenDropdownId(null); }, title: "Close" },
                    React.createElement("svg", { width: "18", height: "18", viewBox: "0 0 24 24", fill: "none", xmlns: "http://www.w3.org/2000/svg" },
                      React.createElement("path", { d: "M6 6L18 18", stroke: "#6b7280", strokeWidth: "2", strokeLinecap: "round" }),
                      React.createElement("path", { d: "M6 18L18 6", stroke: "#6b7280", strokeWidth: "2", strokeLinecap: "round" })
                    )
                  )
                ),
                React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: 10, minWidth: 320 } },
                  m.video ? React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
                    React.createElement("div", { style: { fontWeight: 800 } }, m.video.name),
                    React.createElement("video", { className: "video-player", controls: true, src: m.video.url, style: { maxWidth: 420, borderRadius: 8 } }),
                    React.createElement("div", { style: { display: 'flex', gap: 8 } },
                      React.createElement("button", { className: "btn", onClick: function () { onMarkComplete(course.id, m.id); setOpenDropdownId(null); } }, "Mark Complete"),
                      React.createElement("button", { className: "btn secondary", onClick: function () { return setOpenDropdownId(null); } }, "Close"),
                      React.createElement("button", { className: "btn secondary", onClick: function () { onDeleteVideo(course.id, m.id); setOpenDropdownId(null); } }, "Delete")
                    )
                  ) : React.createElement("div", { style: { display: 'flex', flexDirection: 'column', gap: 8 } },
                    React.createElement("div", { style: { fontWeight: 800 } }, "Upload video for " + m.title),
                    React.createElement("label", { style: { fontSize: 13, color: '#6b7280' } }, fileNames[m.id] ? ("Selected: " + fileNames[m.id]) : 'No file chosen'),
                    React.createElement("input", {
                      type: "file",
                      accept: "video/*",
                      onChange: function (e) {
                        if (e.target.files && e.target.files[0]) {
                          handleFile(m.id, e.target.files[0]);
                        }
                      }
                    }),
                    uploading[m.id] && React.createElement("div", { className: "small", style: { color: '#0b5cff' } }, "Uploading..."),
                    React.createElement("div", { style: { display: 'flex', gap: 8 } },
                      React.createElement("button", { className: "btn secondary", onClick: function () { return setOpenDropdownId(null); } }, "Cancel")
                    )
                  )
                )
              )
            )
          );
        }))
      ),

      /* right column (progress, details) */
      React.createElement("div", { style: { width: 320, display: 'flex', flexDirection: 'column', gap: 12 } },
        React.createElement("div", { className: "certificate center" },
          React.createElement("div", { style: { fontWeight: 800, fontSize: 16 } }, "Progress"),
          React.createElement("div", { style: { fontSize: 12, color: '#6b7280' } }, "Complete modules to earn certificate"),
          React.createElement("div", { style: { display: 'flex', gap: 8, alignItems: 'center', marginTop: 8 } },
            React.createElement("div", { className: "progress-bar" }, React.createElement("i", { style: { width: percent() + "%" } })),
            React.createElement("div", { style: { fontWeight: 800 } }, percent() + "%")
          ),
          React.createElement("div", { style: { display: 'flex', gap: 8, marginTop: 12 } },
            React.createElement("button", { className: "btn", onClick: function () { return onGetCertificate(course); } }, "Get Certificate"),
            React.createElement("button", { className: "btn secondary", onClick: onLogout }, "Logout")
          )
        ),
        React.createElement("div", { style: { padding: 12, borderRadius: 10, background: '#fff', boxShadow: '0 8px 24px rgba(15,23,42,0.04)' } },
          React.createElement("div", { style: { fontWeight: 800 } }, "Course Details"),
          React.createElement("div", { style: { color: '#6b7280', fontSize: 13, marginTop: 8 } }, course.description),
          React.createElement("div", { style: { display: 'flex', gap: 8, marginTop: 12 } },
            React.createElement("div", { style: { fontSize: 13, color: '#6b7280' } }, "Duration"),
            React.createElement("div", { style: { fontWeight: 800 } }, course.duration)
          ),
          React.createElement("div", { style: { display: 'flex', gap: 8, marginTop: 8 } },
            React.createElement("div", { style: { fontSize: 13, color: '#6b7280' } }, "Difficulty"),
            React.createElement("div", { style: { fontWeight: 800 } }, course.difficulty)
          )
        )
      )
    )
  );
}

function CertificateModal(props) {
  var user = props.user, course = props.course, onClose = props.onClose;
  var canvasRef = React.useRef(null);

  // signature image
  var signatureImg = React.useMemo(function () {
    var img = new Image();
    img.src = '/signature.png';
    return img;
  }, []);

  React.useEffect(function () {
    var c = canvasRef.current;
    if (!c) return;

    c.width = 1200;
    c.height = 820;
    var ctx = c.getContext('2d');

    // ===== GOLD BACKGROUND =====
    var bgGrad = ctx.createLinearGradient(0, 0, 0, c.height);
    bgGrad.addColorStop(0, '#fff9e6');
    bgGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, c.width, c.height);

    // ===== GOLD BORDER =====
    var gold = ctx.createLinearGradient(0, 0, c.width, 0);
    gold.addColorStop(0, '#d4af37');
    gold.addColorStop(0.5, '#f5e6a8');
    gold.addColorStop(1, '#d4af37');
    ctx.strokeStyle = gold;
    ctx.lineWidth = 6;
    ctx.strokeRect(30, 30, c.width - 60, c.height - 60);

    // ===== HEADER =====
    ctx.fillStyle = '#0b5cff';
    ctx.fillRect(60, 60, c.width - 120, 120);

    // ===== CTA LOGO (LEFT) =====
    drawCTALogo(ctx, 90, 85, 180, 70);

    // ===== TITLE =====
    ctx.textAlign = 'center';
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 52px Georgia';
    ctx.fillText('Certificate of Completion', c.width / 2, 260);

    // ===== SUBTITLE =====
    ctx.font = '26px Arial';
    ctx.fillStyle = '#374151';
    ctx.fillText('This is proudly presented to', c.width / 2, 320);

    // ===== NAME =====
    ctx.font = 'bold 42px Arial';
    ctx.fillStyle = '#0b1726';
    ctx.fillText(user.name, c.width / 2, 380);

    // ===== COURSE =====
    ctx.font = '22px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('for successfully completing the course', c.width / 2, 440);

    ctx.font = 'bold 30px Arial';
    ctx.fillStyle = '#111827';
    ctx.fillText(course.name, c.width / 2, 490);

    // ===== DIVIDER =====
    ctx.strokeStyle = '#d4af37';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(300, 530);
    ctx.lineTo(900, 530);
    ctx.stroke();

    // ===== ISSUER =====
    ctx.font = '16px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('Issued by CTA Learning', c.width / 2, 565);

    // ===== SIGNATURE =====
    drawSignature(
      ctx,
      c.width,
      c.height,
      'CHAITANYA',
      'Founder, CTA Learning',
      signatureImg
    );

    // ===== QR CODE =====
    drawQRCode(
      ctx,
      120,
      c.height - 260,
      140,
      buildVerificationURL(user, course)
    );
    var certId = generateCertificateId(user, course);
var issueDate = formatIssueDate();

drawCertificateMeta(
  ctx,
  120,
  c.height - 350,
  certId,
  issueDate
);

    function generateCertificateId(user, course) {
  var base = user.name + course.name + Date.now();
  var hash = 0;
  for (var i = 0; i < base.length; i++) {
    hash = ((hash << 5) - hash) + base.charCodeAt(i);
    hash |= 0;
  }
  return 'CTA-' + new Date().getFullYear() + '-' + Math.abs(hash).toString(16).toUpperCase().slice(0, 6);
}

function formatIssueDate() {
  var d = new Date();
  return d.toLocaleDateString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  });
}


    // ===== WATERMARK =====
    ctx.globalAlpha = 0.05;
    ctx.font = 'bold 150px Arial';
    ctx.fillStyle = '#0b1726';
    ctx.fillText('CTA', 480, 760);
    ctx.globalAlpha = 1;

    ctx.textAlign = 'start';

  }, [user, course, signatureImg]);

  function download() {
    var c = canvasRef.current;
    if (!c) return;
    var a = document.createElement('a');
    a.href = c.toDataURL('image/png');
    a.download =
  user.name.replace(/\s+/g, '_') +
  '_' +
  generateCertificateId(user, course) +
  '.png';

    a.click();
  }

return React.createElement(
  "div",
  { style: { position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 999 } },
  React.createElement("div", {
    style: { position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.5)' },
    onClick: onClose
  }),
  React.createElement(
    "div",
    { style: { width: 880, background: '#fff', padding: 18, borderRadius: 12, zIndex: 1000, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 } },
    
    // Certificate canvas
    React.createElement("canvas", { 
      ref: canvasRef, 
      style: { width: '90%', height: 'auto',marginTop:70,border: '2px solid black', borderRadius: 8, boxShadow: '0 10px 30px rgba(0,0,0,0.2)' } 
    }),

    // Buttons below certificate
    React.createElement(
      "div",
      { style: { display: 'flex', gap: 10, marginTop: 10 } },
      React.createElement("button", { className: "btn", onClick: download }, "Download"),
      React.createElement("button", { className: "btn secondary", onClick: onClose }, "Close")
    )
  )
);


}

/* ================= HELPERS ================= */

function buildVerificationURL(user, course) {
  return (
    'https://cta-learning.com/verify' +
    '?name=' + encodeURIComponent(user.name) +
    '&course=' + encodeURIComponent(course.name)
  );
}

// QR generator (simple, dependency-free)
function drawQRCode(ctx, x, y, size, text) {
  var qr = qrcode(0, 'M');   // version auto, medium error correction
  qr.addData(text);
  qr.make();

  var count = qr.getModuleCount();
  var cellSize = size / count;

  ctx.fillStyle = '#ffffff';
  ctx.fillRect(x - 8, y - 8, size + 16, size + 16);

  ctx.fillStyle = '#111827';
  for (var row = 0; row < count; row++) {
    for (var col = 0; col < count; col++) {
      if (qr.isDark(row, col)) {
        ctx.fillRect(
          x + col * cellSize,
          y + row * cellSize,
          cellSize,
          cellSize
        );
      }
    }
  }

  ctx.font = '12px Arial';
  ctx.fillStyle = '#374151';
  ctx.textAlign = 'center';
  ctx.fillText('Scan to Verify', x + size / 2, y + size + 18);
  ctx.textAlign = 'start';
}
function drawCertificateMeta(ctx, x, y, certId, issueDate) {
  ctx.font = '14px Arial';
  ctx.fillStyle = '#374151';

  ctx.fillText('Certificate ID:', x, y);
  ctx.font = 'bold 14px Arial';
  ctx.fillText(certId, x + 110, y);

  ctx.font = '14px Arial';
  ctx.fillText('Issued On:', x, y + 22);
  ctx.font = 'bold 14px Arial';
  ctx.fillText(issueDate, x + 110, y + 22);
}



// CTA logo
function drawCTALogo(ctx, x, y, w, h) {
  var grad = ctx.createLinearGradient(x, y, x + w, y + h);
  grad.addColorStop(0, '#0b5cff');
  grad.addColorStop(1, '#0b8cff');
  ctx.fillStyle = grad;
  roundRect(ctx, x, y, w, h, 14, true, false);

  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 30px Arial';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CTA', x + w / 2, y + h / 2);
  ctx.textAlign = 'start';
  ctx.textBaseline = 'alphabetic';
}

// Signature
function drawSignature(ctx, cw, ch, name, title, img) {
  // signature block width and height
  const sigW = 280;
  const sigH = 80;

  // Divider line Y position
  const dividerY = 530;

  // Move signature a bit right to align with founder name
  const spacing = 20; // vertical space from divider
  const x = cw - 380; // increased from 420 → 380 (moves right)
  const y = dividerY + spacing;

  // Draw signature image if loaded
  
  if (img && img.complete) {
    ctx.drawImage(img, x, y, sigW, sigH);
  } else {
    ctx.font = 'italic 34px "Segoe Script", cursive';
    ctx.fillStyle = '#111827';
    ctx.fillText(name, x + sigW / 2, y + sigH - 10);
  }

  // Draw line under signature
  const lineY = y + sigH + 8;
  ctx.strokeStyle = '#9ca3af';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(x, lineY);
  ctx.lineTo(x + sigW, lineY);
  ctx.stroke();

  // Founder name (centered under signature line)
  const nameY = lineY + 22;
  ctx.font = 'bold 16px Arial';
  ctx.fillStyle = '#111827';
  ctx.textAlign = 'center';
  ctx.fillText(name, x + sigW / 2, nameY);

  // Title / designation
  const titleY = nameY + 18;
  ctx.font = '14px Arial';
  ctx.fillStyle = '#6b7280';
  ctx.fillText(title, x + sigW / 2, titleY);

  // Reset text alignment
  ctx.textAlign = 'start';
}



// Rounded rect
function roundRect(ctx, x, y, w, h, r, fill, stroke) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}


function SampleCertificate(props) {
  var title = props.title || 'Course Name';
  var name = props.name || 'Sample Learner';
  var canvasRef = useRef(null);
  var _a = useState(false), showSampleModal = _a[0], setShowSampleModal = _a[1];

  // draw the sample certificate on the canvas for inline preview
  useEffect(function () {
    var c = canvasRef.current;
    if (!c) return;
    c.width = 1200;
    c.height = 800;
    var ctx = c.getContext('2d');

    // background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, c.width, c.height);

    // header bar
    ctx.fillStyle = '#0b5cff';
    ctx.fillRect(40, 40, c.width - 80, 120);

    // title
    ctx.fillStyle = '#0b1726';
    ctx.font = 'bold 36px Arial';
    ctx.fillText('Certificate of Completion', 80, 220);

    // subtitle
    ctx.font = '20px Arial';
    ctx.fillStyle = '#374151';
    ctx.fillText('This certifies that', 80, 300);

    // name
    ctx.font = 'bold 28px Arial';
    ctx.fillStyle = '#111827';
    ctx.fillText(name, 80, 360);

    // course
    ctx.font = '18px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('has successfully completed the course', 80, 420);
    ctx.font = 'bold 22px Arial';
    ctx.fillStyle = '#111827';
    ctx.fillText(title, 80, 470);

    // issuer
    ctx.font = '14px Arial';
    ctx.fillStyle = '#6b7280';
    ctx.fillText('Issued by CTA Learning', 80, 540);

    // decorative line
    ctx.fillStyle = '#0b5cff';
    ctx.fillRect(80, 600, 360, 6);

    // watermark
    ctx.globalAlpha = 0.06;
    ctx.font = 'bold 120px Arial';
    ctx.fillStyle = '#0b1726';
    ctx.fillText('CTA', 520, 720);
    ctx.globalAlpha = 1;

    // draw CTA logo (reuse helper if present)
    if (typeof drawCTALogo === 'function') {
      drawCTALogo(ctx, c.width - 220, 60, 160, 64);
    } else {
      // fallback: small colored rectangle
      ctx.fillStyle = '#0b5cff';
      roundRect(ctx, c.width - 220, 60, 160, 64, 12, true, false);
      ctx.fillStyle = '#fff';
      ctx.font = 'bold 28px Arial';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('CTA', c.width - 220 + 80, 60 + 32);
      ctx.textAlign = 'start';
      ctx.textBaseline = 'alphabetic';
    }
  }, [title, name]);

  // open modal showing the certificate (re-uses CertificateModal)
  function openSampleModal() {
    setShowSampleModal(true);
  }
  function closeSampleModal() {
    setShowSampleModal(false);
  }

  return React.createElement("div", { className: "sample-cert-wrap" },
    React.createElement("div", { className: "sample-cert-heading" }, "Sample Certificate"),
    React.createElement("div", { className: "sample-cert-card" },
      // clicking the canvas opens the modal
      React.createElement("canvas", {
        ref: canvasRef,
        className: "sample-cert-canvas",
        style: { width: '100%', height: 'auto', cursor: 'pointer' },
        onClick: openSampleModal,
        title: "Click to preview certificate"
      }),
      React.createElement("div", { className: "sample-cert-actions" },
        React.createElement("button", { className: "btn", onClick: openSampleModal }, "Preview"),
        React.createElement("button", { className: "btn secondary", onClick: function () { return alert('This is a preview only. Enroll to receive a personalized certificate.'); } }, "Learn More")
      )
    ),

    // render CertificateModal for the sample when requested
    showSampleModal && React.createElement(CertificateModal, {
      user: { name: name, email: '' },
      course: { name: title, slug: (title || 'sample').toLowerCase().replace(/\s+/g, '-') },
      onClose: closeSampleModal
    })
  );
}


  function App() {
    var toast = useToast();
    var _a = useState('dashboard'), route = _a[0], setRoute = _a[1];
    var _b = useState([]), courses = _b[0], setCourses = _b[1];
    var _c = useState(null), user = _c[0], setUser = _c[1];
    var _d = useState([]), users = _d[0], setUsers = _d[1];
    var _e = useState([]), enrolls = _e[0], setEnrolls = _e[1];
    var _f = useState({}), progress = _f[0], setProgress = _f[1];
    var _g = useState(null), activeCourse = _g[0], setActiveCourse = _g[1];
    var _h = useState(null), showCert = _h[0], setShowCert = _h[1];
    var _i = useState(['dashboard']), navHistory = _i[0], setNavHistory = _i[1];

    useEffect(function () {
      setNavHistory(function (h) {
        if (!h || h.length === 0) return [route];
        if (h[h.length - 1] === route) return h;
        return h.concat([route]);
      });
    }, [route]);
useEffect(() => {
  fetch("http://localhost:5000/api/courses")
    .then(res => res.json())
    .then(data => {
      console.log("Courses fetched:", data); // ✅ check structure
      setCourses(data.courses || data);
    })
    .catch(err => console.error("Failed to fetch courses:", err));
}, []);
    function handleBack() {
      setNavHistory(function (h) {
        if (!h || h.length <= 1) {
          setRoute('dashboard');
          return ['dashboard'];
        }
        var next = h.slice(0, h.length - 1);
        var prev = next[next.length - 1] || 'dashboard';
        setRoute(prev);
        return next;
      });
    }

    function handleRegister(_a) {
      var email = _a.email, name = _a.name, pin = _a.pin;
      fetch("http://localhost:5000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, pin })
      })
        .then(res => res.json())
        .then(data => {
          if (data.message === "Registration successful") {
            toast.push('Registration successful');
            // Optionally, auto-login after registration
            handleLogin({ email, pin });
          } else {
            toast.push(data.message || 'Registration failed');
            setRoute('auth');
          }
        })
        .catch(err => {
          toast.push('Registration failed');
          setRoute('auth');
        });
    }

    function handleLogin(_a) {
      var email = _a.email, pin = _a.pin;
      fetch("http://localhost:5000/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, pin })
      })
        .then(res => res.json())
        .then(data => {
          if (data.userId) {
            setUser({ id: data.userId, email: email, name: email.split('@')[0], pin: pin });
            toast.push('Login successful');
            setRoute('courses');
          } else {
            toast.push(data.message || 'Invalid credentials');
          }
        })
        .catch(err => {
          toast.push('Login failed');
        });
    }
    function handleBack() {
  setNavHistory(function (h) {
    if (!h || h.length <= 1) {
      setRoute('dashboard');
      return [];
    }
    var next = h.slice(0, h.length - 1);
    var prev = next[next.length - 1] || 'dashboard';
    setRoute(prev);
    return next;
  });
}


    function handleLogout() {
      var updated = users.map(function (u) { return (Object.assign({}, u, { _active: false })); });
      setUsers(updated);
      setUser(null);
      setRoute('dashboard');
      toast.push('Logged out');
    }

    function handleAddCourse() {
      if (!user) {
        toast.push('You must register or login to add a course');
        setRoute('auth');
        return;
      }
      var name = prompt('Course name');
      if (!name)
        return;
      var slug = name.toLowerCase().replace(/\s+/g, '-');
      var newCourse = {
        id: uid('course'),
        slug: slug,
        name: name,
        difficulty: 'Custom',
        duration: 'TBD',
        description: 'Custom course created by admin.',
        modules: Array.from({ length: 12 }).map(function (_, i) { return ({ id: uid('m'), title: "Module-" + (i + 1), video: null }); })
      };
      setCourses(function (c) { return c.concat([newCourse]); });
      toast.push('Course added');
    }

    function handleEnrollClick(course) {
      if (!user) {
        setRoute('auth');
        toast.push('Please register or login to enroll');
        return;
      }
      var already = enrolls.find(function (e) { return e.courseId === course.id && e.userId === user.id; });
      if (already) {
        toast.push('Already enrolled');
        setActiveCourse(course);
        setRoute('courseDetail');
        return;
      }
      var newEnroll = { id: uid('enr'), courseId: course.id, userId: user.id, created: Date.now() };
      setEnrolls(function (e) { return e.concat([newEnroll]); });
      toast.push('Enroll successful');
      setActiveCourse(course);
      setRoute('courseDetail');
    }

    function handleOpenCourse(course) {
      setActiveCourse(course);
      setRoute('courseDetail');
    }

    function handleUploadVideo(courseId, moduleId, video) {
      var updated = courses.map(function (c) {
        if (c.id !== courseId)
          return c;
        return Object.assign({}, c, { modules: c.modules.map(function (m) { return (m.id === moduleId ? Object.assign({}, m, { video: video }) : m); }) });
      });
      setCourses(updated);
      toast.push('Video uploaded');
    }

    function handleDeleteVideo(courseId, moduleId) {
      var updated = courses.map(function (c) {
        if (c.id !== courseId)
          return c;
        return Object.assign({}, c, { modules: c.modules.map(function (m) {
            if (m.id !== moduleId)
              return m;
            try {
              if (m.video && m.video.url && typeof URL.revokeObjectURL === 'function') {
                URL.revokeObjectURL(m.video.url);
              }
            }
            catch (e) { }
            return Object.assign({}, m, { video: null });
          }) });
      });
      setCourses(updated);
      var p = Object.assign({}, progress);
      if (p[courseId] && p[courseId][moduleId]) {
        delete p[courseId][moduleId];
        setProgress(p);
      }
      toast.push('Video deleted');
    }

    function handleMarkComplete(courseId, moduleId) {
      var p = Object.assign({}, progress);
      if (!p[courseId])
        p[courseId] = {};
      p[courseId][moduleId] = true;
      setProgress(p);
      toast.push('Module marked complete');
    }

    function handleGetCertificate(course) {
      var total = course.modules.length;
      var done = course.modules.filter(function (m) { return progress[course.id] && progress[course.id][m.id]; }).length;
      if (done < total) {
        toast.push('Complete all modules to get certificate');
        return;
      }
      setShowCert({ course: course });
    }

    var enrolledMap = {};
    enrolls.forEach(function (e) {
      enrolledMap[e.courseId] = enrolledMap[e.courseId] || {};
      enrolledMap[e.courseId][e.userId] = true;
    });
    var enrolledByUser = {};
    enrolls.filter(function (e) { return user && e.userId === user.id; }).forEach(function (e) { return enrolledByUser[e.courseId] = true; });

    return React.createElement(React.Fragment, null,
      React.createElement("div", { className: "app-shell" },
        React.createElement(NavBar, {
          route: route,
          setRoute: setRoute,
          user: user,
          onLogout: handleLogout,
          onBack: handleBack,
          canGoBack: (navHistory && navHistory.length > 1),
          progressPercent: (function () {
            if (!user || !activeCourse) return 0;
            var c = courses.find(function (x) { return x.id === activeCourse.id; });
            if (!c) return 0;
            var total = c.modules.length;
            var done = (progress[c.id] ? Object.keys(progress[c.id]).length : 0);
            return Math.round((done / total) * 100);
          })(),
          onGetCertificate: function () { return activeCourse && handleGetCertificate(activeCourse); }
        }),
        route === 'dashboard' && React.createElement(React.Fragment, null,
          React.createElement(Hero, { onEnrollClick: function () { return setRoute('auth'); }, user: user }),
          React.createElement("div", { className: "container" },
            React.createElement("div", { style: { flex: 1 } },
              React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 } },
                React.createElement("div", { style: { fontWeight: 800, fontSize: 18 } }, "Welcome"),
                React.createElement("div", { style: { color: '#6b7280' } }, "Get started by exploring courses")
              ),
              React.createElement("div", { style: { padding: 18, background: '#fff', borderRadius: 12, boxShadow: '0 8px 24px rgba(15,23,42,0.04)' } },
                React.createElement("h3", { style: { marginTop: 0 } }, "Ready to learn?"),
                React.createElement("p", { style: { color: '#6b7280' } }, "Click the Courses button in the navigation or register/login to see available programs. Your progress and certificates will be tracked once you enroll."),
                React.createElement("div", { style: { display: 'flex', gap: 12, marginTop: 12 } },
                  React.createElement("button", { className: "btn", onClick: function () { return setRoute('courses'); } }, "View Courses"),
                  React.createElement("button", { className: "btn secondary", onClick: function () { return setRoute('auth'); } }, "Register / Login")
                )
              )
            ),
            React.createElement("div", { style: { width: 360 } },
              React.createElement("div", { className: "form-wrap" },
                React.createElement("div", { style: { fontWeight: 800 } }, "Quick Enrollment"),
                React.createElement("div", { style: { color: '#6b7280', fontSize: 13 } }, "Register quickly to enroll in any course and track progress."),
                React.createElement("div", { style: { display: 'flex', gap: 8, marginTop: 12 } },
                  React.createElement("button", { className: "btn", onClick: function () { return setRoute('auth'); } }, "Register / Login"),
                  React.createElement("button", { className: "btn secondary", onClick: function () { return setRoute('courses'); } }, "View Courses")
                )
              )
            )
          )
        ),
        route === 'about' && React.createElement(React.Fragment, null,
          React.createElement("div", { style: { padding: 18, background: '#fff', borderRadius: 12, boxShadow: '0 8px 24px rgba(15,23,42,0.04)' } },
            React.createElement("h2", { style: { marginTop: 0 } }, "About CTA Learning"),
            React.createElement("p", { style: { color: '#6b7280' } }, "CTA Learning is built to help organizations deliver consistent training at scale. The platform supports course creation, video lessons, student enrollment, progress tracking, and certificate issuance. It is designed for clarity and professional presentation so teams can focus on learning outcomes."),
            React.createElement("div", { style: { display: 'flex', gap: 12, marginTop: 12 } },
              React.createElement("div", { style: { padding: 12, background: '#f8fafc', borderRadius: 8 } },
                React.createElement("div", { style: { fontWeight: 800 } }, "Create"),
                React.createElement("div", { style: { color: '#6b7280' } }, "Build courses and modules")
              ),
              React.createElement("div", { style: { padding: 12, background: '#f8fafc', borderRadius: 8 } },
                React.createElement("div", { style: { fontWeight: 800 } }, "Deliver"),
                React.createElement("div", { style: { color: '#6b7280' } }, "Upload videos and lessons")
              ),
              React.createElement("div", { style: { padding: 12, background: '#f8fafc', borderRadius: 8 } },
                React.createElement("div", { style: { fontWeight: 800 } }, "Certify"),
                React.createElement("div", { style: { color: '#6b7280' } }, "Issue completion certificates")
              )
            )
          )
        ),
        route === 'auth' && React.createElement(React.Fragment, null,
          React.createElement("div", { style: { display: 'flex', gap: 18 } },
            React.createElement(AuthPanel, { onRegister: handleRegister, onLogin: handleLogin }),
            React.createElement("div", { style: { flex: 1 } },
              React.createElement("div", { style: { padding: 18, background: '#fff', borderRadius: 12, boxShadow: '0 8px 24px rgba(15,23,42,0.04)' } },
                React.createElement("h3", { style: { marginTop: 0 } }, "Why register?"),
                React.createElement("p", { style: { color: '#6b7280' } }, "Registering allows you to enroll in courses, track your progress, and receive certificates. Your name will appear on certificates exactly as entered during registration."),
                React.createElement("div", { style: { display: 'flex', gap: 8, marginTop: 12 } },
                  React.createElement("div", { style: { padding: 12, background: '#f1f5f9', borderRadius: 8, fontWeight: 700, color: '#0b5cff' } }, "Track Progress"),
                  React.createElement("div", { style: { padding: 12, background: '#f1f5f9', borderRadius: 8, fontWeight: 700, color: '#0b5cff' } }, "Get Certified")
                )
              )
            )
          )
        ),
        route === 'courses' && React.createElement(React.Fragment, null,
          React.createElement("div", { style: { display: 'flex', gap: 18 } },
           React.createElement("div", { style: { flex: 1 } },
  React.createElement("div", { style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 } },
    React.createElement("div", { style: { fontWeight: 800, fontSize: 18 } }, "All Courses"),
    React.createElement("div", { style: { color: '#6b7280' } }, "Select a course to begin")
  ),
  React.createElement(CoursesList, { courses: courses, onAddCourse: handleAddCourse, onOpenCourse: handleOpenCourse, onEnrollClick: handleEnrollClick, enrolledMap: enrolledByUser, user: user }),
  // sample certificate preview shown to all users in courses page
  React.createElement(SampleCertificate, { title: "Python for Professionals", name: "Sample Learner" })
),
            React.createElement("div", { style: { width: 360 } },
              React.createElement("div", { className: "form-wrap" },
                React.createElement("div", { style: { fontWeight: 800 } }, "Your Account"),
                !user && React.createElement("div", { style: { color: '#6b7280' } }, "You are not logged in. Register to enroll and track progress."),
                user && React.createElement("div", null,
                  React.createElement("div", { style: { fontWeight: 800 } }, user.name),
                  React.createElement("div", { style: { color: '#6b7280' } }, user.email),
                  React.createElement("div", { style: { display: 'flex', gap: 8, marginTop: 12 } },
                    React.createElement("button", { className: "btn", onClick: function () { return setRoute('dashboard'); } }, "Back to Home"),
                    React.createElement("button", { className: "btn secondary", onClick: handleLogout }, "Logout")
                  )
                )
              )
            )
          )
        ),
        route === 'courseDetail' && activeCourse && user && React.createElement(React.Fragment, null,
          React.createElement(CourseDetail, {
            course: courses.find(function (c) { return c.id === activeCourse.id; }),
            user: user,
            progressMap: progress,
            onUploadVideo: handleUploadVideo,
            onDeleteVideo: handleDeleteVideo,
            onMarkComplete: handleMarkComplete,
            onGetCertificate: handleGetCertificate,
            onLogout: handleLogout,
            onBack: function () { return setRoute('courses'); }
          })
        ),
        React.createElement(Footer, null)
      ),
      toast.toasts.map(function (t) { return React.createElement("div", { className: "toast", key: t.id }, t.text); }),
      showCert && React.createElement(CertificateModal, { user: user, course: showCert.course, onClose: function () { return setShowCert(null); } })
    );
  }

  ReactDOM.createRoot(document.getElementById('root')).render(React.createElement(App));
})();

// ===============================
// 1. REGISTER FUNCTION
// ===============================
function registerUser(name, email, pin) {
  fetch("http://localhost:5000/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, pin })
  })
  .then(res => res.json())
  .then(data => {
    alert(data.message);
  })
  .catch(err => console.error(err));
}

// ===============================
// 2. LOGIN FUNCTION
// ===============================
function loginUser(email, pin) {
  fetch("http://localhost:5000/api/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, pin })
  })
  .then(res => res.json())

.then(data => {
  if (data.userId) {
    currentUserId = data.userId; // store in memory
    alert("Login successful");
  } else {
    alert(data.message);
  }
})
  .catch(err => console.error(err));
}

// ===============================
// 3. VIDEO PROGRESS (BOTTOM ONLY)
// ===============================
document.addEventListener("DOMContentLoaded", () => {
  const video = document.getElementById("courseVideo");
  if (!video) return;

  video.addEventListener("pause", () => {
    saveProgress(video.currentTime, false);
  });

  video.addEventListener("ended", () => {
    saveProgress(video.duration, true);
  });
});

function saveProgress(time, completed) {
  fetch("http://localhost:5000/api/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
  userId: currentUserId,
  courseId: "COURSE_ID_HERE",
  watchedDuration: Math.floor(time),
  completed
})
  });
}