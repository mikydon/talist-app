/* Talist — icons, the knowledge map and the observation tray (all inline SVG). */
(function () {
  var I = {
    look: '<path d="M4 9.5C6.200 8.200 9 7.500 12 7.500s5.800.7 8 2v7c-2.200-1.300-5-2-8-2s-5.800.7-8 2z"/><path d="M7.500 4.200 5 6M16.500 4.200 19 6"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    home: '<path d="M4 11.2 12 4.5l8 6.7V19a1.5 1.5 0 0 1-1.5 1.5H15v-5.5H9v5.5H5.500A1.500 1.500 0 0 1 4 19z"/>',
    explore: '<circle cx="12" cy="12" r="8.500"/><path d="m15.500 8.500-2 5-5 2 2-5z"/>',
    practice: '<circle cx="12" cy="12" r="8.500"/><circle cx="12" cy="12" r="4.500"/><circle cx="12" cy="12" r=".8" fill="currentColor"/>',
    progress: '<path d="M4 20h16M7 16.500v-4M12 16.500V5M17 16.500V9"/>',
    mind: '<path d="M9 20.500v-3H7.500A1.500 1.500 0 0 1 6 16v-2.500l-1.700-.6L6 9.800A6.500 6.500 0 1 1 15.500 16v4.500"/><path d="M12.500 7.500a2 2 0 1 0 1.500 3.300"/>',
    people: '<circle cx="9" cy="8.500" r="3.200"/><path d="M3.500 19c.4-3.300 2.600-5 5.500-5s5.100 1.700 5.500 5M15.500 5.700a3 3 0 0 1 0 5.600M17 14.300c2 .6 3.200 2.200 3.500 4.700"/>',
    scale: '<path d="M12 4v16M8 20h8M5 7.500 12 6l7 1.500M5 7.500 2.800 13a2.400 2.400 0 0 0 4.400 0zM19 7.500 16.800 13a2.400 2.400 0 0 0 4.400 0z"/>',
    lens: '<circle cx="10.500" cy="10.500" r="6"/><path d="m15 15 5 5"/>',
    gear: '<path d="M10.2 5.5L10.4 2.9L13.6 2.9L13.8 5.5L15.3 6.2L17.3 4.5L19.5 6.7L17.8 8.7L18.5 10.2L21.1 10.4L21.1 13.6L18.5 13.8L17.8 15.3L19.5 17.3L17.3 19.5L15.3 17.8L13.8 18.5L13.6 21.1L10.4 21.1L10.2 18.5L8.7 17.8L6.7 19.5L4.5 17.3L6.2 15.3L5.5 13.8L2.9 13.6L2.9 10.4L5.5 10.2L6.2 8.7L4.5 6.7L6.7 4.5L8.7 6.2z"/><circle cx="12" cy="12" r="2.9"/>',
    back: '<path d="m14.500 5.500-6.500 6.500 6.500 6.500"/>', next: '<path d="m9.500 5.500 6.500 6.500-6.500 6.500"/>',
    save: '<path d="M7 4.500h10a1 1 0 0 1 1 1V20l-6-4-6 4V5.500a1 1 0 0 1 1-1z"/>',
    check: '<path d="m5.500 12.500 4.200 4.200 8.800-9.400"/>', cross: '<path d="m7 7 10 10M17 7 7 17"/>',
    flame: '<path d="M12 3.500c.6 3.300 5.500 5.300 5.500 10.300a5.500 5.500 0 0 1-11 0c0-2 .9-3.300 2-4.500.2 1.300.8 2.100 1.700 2.500C10 8.600 10.500 5.600 12 3.500z"/>',
    book: '<path d="M12 6.500C10 5 7 4.700 4 5v13.500c3-.3 6 0 8 1.500 2-1.500 5-1.800 8-1.500V5c-3-.3-6 0-8 1.500zM12 6.500V20"/>',
    eye: '<path d="M2.800 12S6.300 5.800 12 5.800 21.200 12 21.200 12 17.700 18.200 12 18.200 2.800 12 2.800 12z"/><circle cx="12" cy="12" r="2.800"/>',
    cards: '<rect x="7.500" y="4" width="12" height="14.500" rx="2"/><path d="M4.500 7.500V19a2 2 0 0 0 2 2h9"/>',
    folder: '<path d="M3.500 18V6.500A1.500 1.500 0 0 1 5 5h4.200l2 2.500H19A1.500 1.500 0 0 1 20.500 9v9a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 18z"/>',
    quiz: '<path d="M8.800 9a3.300 3.300 0 1 1 4.900 2.900c-1.100.6-1.700 1.200-1.700 2.600"/><circle cx="12" cy="18" r=".9" fill="currentColor"/>',
    star: '<path d="m12 4 2.400 5.100 5.600.7-4.100 3.800 1.100 5.500L12 16.400 7 19.100l1.100-5.500L4 9.800l5.600-.7z"/>',
    lock: '<rect x="5.500" y="10.500" width="13" height="9.500" rx="2"/><path d="M8.500 10.500V8a3.500 3.500 0 0 1 7 0v2.500"/>'
  };
  var LESSON = { // one icon for every lesson, by its id; a lesson without one gets the icon of its field
    "inattentional-blindness": '<path d="M2.8 12S6.3 5.8 12 5.8 21.2 12 21.2 12 17.7 18.2 12 18.2 2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/><path d="M4.5 19.500l15-15"/>',
    "observational-reasoning": '<circle cx="10" cy="10" r="6.5" fill="currentColor" fill-opacity=".26" stroke="none"/><circle cx="10" cy="10" r="6.5"/><path d="M6.3 9.4A3.9 3.9 0 0 1 9.3 6.2"/><path d="m14.7 14.7 1.5 1.5"/><path d="m16.4 16.4 4 4" stroke-width="3.2"/>',
    "situation-awareness": '<circle cx="12" cy="12" r="8.8"/><circle cx="12" cy="12" r="4.6"/><path d="M12 12 18.2 5.8A8.8 8.8 0 0 0 12 3.2z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M12 12l6.2-6.2M12 3.2v2M12 18.8v2M3.2 12h2M18.8 12h2"/><circle cx="6.2" cy="9.2" r="1.1" fill="currentColor" stroke="none"/><circle cx="15.6" cy="17.2" r="1.1" fill="currentColor" stroke="none"/>',
    "reconstructive-memory": '<rect x="3" y="4" width="14" height="14.5" rx="1.2" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M17 9.5V5.2A1.2 1.2 0 0 0 15.8 4H4.2A1.2 1.2 0 0 0 3 5.2v12.1a1.2 1.2 0 0 0 1.2 1.2H9.5M5.5 6.5h9v3.5M5.5 6.5v7.5h5.2M5.5 12.5l3-3 2.6 2.6"/><circle cx="11.8" cy="8.7" r="0.7" fill="currentColor" stroke="none"/><path d="m12.3 20.700.7-3.2 6.3-6.3a1.5 1.5 0 0 1 2.2 0l.3.3a1.5 1.5 0 0 1 0 2.2L15.5 20z"/><path d="m18.2 12.4 2.5 2.5"/>',
    "memory-palace": '<path d="M3 8.5 12 3.2l9 5.3z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M3 8.5 12 3.2l9 5.3zM4.5 18.2h15M3 20.8h18"/><rect x="5" y="10.5" width="2.2" height="6.2" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M4.5 10.5h3.2M4.5 16.7h3.2M5 10.5v6.2M7.2 10.5v6.2" stroke-width="1.2"/><rect x="10.9" y="10.5" width="2.2" height="6.2" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M10.4 10.5h3.2M10.4 16.7h3.2M10.9 10.5v6.2M13.1 10.5v6.2" stroke-width="1.2"/><rect x="16.8" y="10.5" width="2.2" height="6.2" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M16.3 10.5h3.2M16.3 16.7h3.2M16.8 10.5v6.2M19 10.5v6.2" stroke-width="1.2"/><circle cx="12" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>',
    "sky-compass": '<circle cx="12" cy="12" r="9"/><path d="M12 5.2 14.2 12H9.8z" fill="currentColor" stroke="none"/><path d="M12 18.8 9.8 12h4.4z"/><path d="M12 3v1M21 12h-1M12 21v-1M3 12h1" stroke-width="1.4"/>',
    "confirmation-bias": '<g transform="translate(0 2.5)"><ellipse cx="12" cy="6.8" rx="8.5" ry="2.6"/><path d="M3.5 6.8 10 13.5V19.2l4-1.8v-3.9l6.5-7.7c-1 3.4-16 3.4-17 0z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M3.5 6.8 10 13.5V19.2l4-1.8v-3.9l6.5-7.7"/></g><path d="m9.5 3.3 1.7 1.7 3.4-3.5"/>',
    "availability-heuristic": '<path d="M7 15.5a4 4 0 0 1-.3-8A5.5 5.5 0 0 1 17.3 8a3.8 3.8 0 0 1 .2 7.5z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M8 15.5H7a4 4 0 0 1-.3-8A5.5 5.5 0 0 1 17.3 8a3.8 3.8 0 0 1 .2 7.5h-1.3"/><path d="M13.3 10 9.5 16h2.7l-1.2 5.5 4.5-7h-2.8z" fill="currentColor" stroke="none"/>',
    "anchoring": '<circle cx="12" cy="4.7" r="1.9"/><path d="M12 6.6V20.5M8 9.8h8"/><path d="M4 14.3c.6 4 4 6.3 8 6.3s7.4-2.3 8-6.3c-1.7 2.5-4.3 3.4-8 3.4s-6.3-.9-8-3.4z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M4 14.3c.6 4 4 6.3 8 6.3s7.4-2.3 8-6.3M2.7 16.8 4 14l2.8 1.5M21.3 16.8 20 14l-2.8 1.5"/>',
    "hindsight-bias": '<circle cx="12.2" cy="12.2" r="8" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M4.2 12.5a8 8 0 1 0 2.5-6M3.8 3.8v4.5h4.5M12.2 7.7v4.6l3.2 1.9"/>',
    "fundamental-attribution": '<circle cx="12" cy="9.3" r="2.9" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M6.7 18.5c.4-3.2 2.5-4.7 5.3-4.7s4.9 1.5 5.3 4.7z" fill="currentColor" fill-opacity=".26" stroke="none"/><circle cx="12" cy="9.3" r="2.9"/><path d="M6.7 18.5c.4-3.2 2.5-4.7 5.3-4.7s4.9 1.5 5.3 4.7zM3.2 8V3.2H8M16 3.2h4.8V8M20.8 16v4.8H16M8 20.8H3.2V16"/>',
    "cognitive-dissonance": '<path d="M8.7 21v-3.2H7A1.7 1.7 0 0 1 5.3 16v-2.7l-1.8-.7 1.8-3.3A7.3 7.3 0 1 1 16.2 16.3V21z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M8.7 21v-3.2H7A1.7 1.7 0 0 1 5.3 16v-2.7l-1.8-.7 1.8-3.3A7.3 7.3 0 1 1 16.2 16.3V21M8.7 8.5h6.5M13.3 6.5l2 2-2 2M16 13H9.5M11.3 11l-2 2 2 2"/>',
    "overconfidence": '<path d="M4 17.5a9 9 0 1 1 16 0H15.3a5 5 0 1 0-6.6 0z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M4 17.5a9 9 0 1 1 16 0zM6.3 13h1.2M8 8.6l.8.8M12 6.7v1.2M17.7 13h-1.2"/><path d="m12 14.3 4-5.5" stroke-width="2.2"/><circle cx="12" cy="14.3" r="1.5" fill="currentColor" stroke="none"/>',
    "reading-faces": '<path d="M6 11V9.200a6 6 0 0 1 12 0V11M6 11c-1.5-.6-1.8 2.9.2 3M18 11c1.5-.6 1.8 2.9-.2 3M6.2 14c.7 4 3.2 6.8 5.8 6.800s5.1-2.8 5.8-6.800M6 9.800c3.5-.2 5.5-1.3 6.5-3 .8 1.7 2.5 2.8 5.5 3"/><path d="M9.5 12.300v.1M14.5 12.300v.1M12 12.500v2.500M9.9 17.500q2.1 1.2 4.2 0"/>',
    "strangers-faces": '<circle cx="8" cy="9" r="3.7" fill="currentColor" fill-opacity=".26" stroke="none"/><circle cx="8" cy="9" r="3.7"/><path d="M2.8 19.8c.3-3.8 2.3-5.6 5.2-5.6 1.4 0 2.500.4 3.4 1.2M6.7 8.7v.1M9.3 8.7v.1"/><circle cx="16.7" cy="9" r="3.7" stroke-dasharray="1.9 2"/><path d="M12.3 19.8c.2-3.8 1.7-5.6 4.4-5.6s4.2 1.8 4.5 5.6" stroke-dasharray="1.9 2"/><path d="M15.9 8.2a1 1 0 1 1 1.3 1l-.4.6M16.8 11v.1" stroke-width="1.3"/>',
    "detecting-lies": '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9c1.5-2.6 3-2.6 4.5 0s3 2.6 4.5 0 3-2.6 4.5 0 3 2.6 4.5 0M3 16h4.500l1.3-2.5 1.9 4.5 1.7-3.7.9 1.700H21"/>',
    "asking-questions": '<path d="M5.5 3.8h13A1.8 1.8 0 0 1 20.3 5.6v9a1.8 1.8 0 0 1-1.8 1.8H12L7.5 20.5v-4.1h-2a1.8 1.8 0 0 1-1.8-1.8v-9a1.8 1.8 0 0 1 1.8-1.8z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M5.5 3.8h13A1.8 1.8 0 0 1 20.3 5.6v9a1.8 1.8 0 0 1-1.8 1.8H12L7.5 20.5v-4.1h-2a1.8 1.8 0 0 1-1.8-1.8v-9a1.8 1.8 0 0 1 1.8-1.8zM9.9 8.3a2.1 2.1 0 1 1 3.1 1.9c-.7.4-1 .8-1 1.5M12 13.7v.1"/>',
    "cold-reading": '<circle cx="12" cy="9.7" r="6.7" fill="currentColor" fill-opacity=".26" stroke="none"/><circle cx="12" cy="9.7" r="6.7"/><path d="M8.1 9.3a4 4 0 0 1 3-3.5"/><path d="M7.2 14.6C7 16 6.8 16.7 5.5 17.6h13c-1.3-.9-1.5-1.6-1.7-3M4.5 20.5h15l-1-2.9h-13z"/><path d="M4.5 20.5h15l-1-2.9h-13z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="m14.6 9.800.5 1.3 1.300.5-1.300.5-.5 1.3-.5-1.3-1.3-.5 1.3-.5z" fill="currentColor" stroke="none"/>',
    "influence": '<path d="M4.5 3.8h4.7v8.4a2.8 2.8 0 0 0 5.6 0V3.8h4.7v8.4a7.5 7.5 0 0 1-15 0z"/><path d="M4.5 3.8h4.7v4H4.5zM14.8 3.8h4.7v4h-4.7z" fill="currentColor" stroke="none"/><path d="M4.5 7.8h4.7v4.4a2.8 2.8 0 0 0 5.6 0V7.8h4.7v4.4a7.5 7.5 0 0 1-15 0z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M2 15.8l-1 1.8M22 15.8l1 1.8" stroke-width="1.4" opacity="0"/>',
    "conformity": '<circle cx="5.500" cy="8" r="2"/><circle cx="12" cy="8" r="2"/><circle cx="18.500" cy="13" r="2" fill="currentColor"/><path d="M3 15.500c.2-2 1.100-3 2.500-3s2.300 1 2.500 3M9.500 15.500c.2-2 1.100-3 2.500-3s2.300 1 2.500 3M16 20.500c.2-2 1.100-3 2.500-3s2.300 1 2.500 3"/>',
    "traces": '<path d="M6.3 11V7.3A2.8 2.8 0 0 1 9.1 4.5h5.8a2.8 2.8 0 0 1 2.8 2.8V11" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M6.3 10V7.3A2.8 2.8 0 0 1 9.1 4.5h5.8a2.8 2.8 0 0 1 2.8 2.8V10M7.2 14.3v-2a2 2 0 1 0-3.3 1.5v3.7a1 1 0 0 0 1 1h14.2a1 1 0 0 0 1-1v-3.7a2 2 0 1 0-3.3-1.5v2zM6.5 18.5l-.6 2.3M17.5 18.5l.6 2.3"/><path d="M3.9 13.8a2 2 0 1 1 3.3-1.5v2h9.6v-2a2 2 0 1 1 3.3 1.5v3.7a1 1 0 0 1-1 1H4.9a1 1 0 0 1-1-1z" fill="currentColor" fill-opacity=".26" stroke="none"/>',
    "writing-style": '<path d="M6.3 15.8C7.5 9.5 11.5 4.5 20.5 3c.6 4-.9 6.9-3.3 8.1l-2.700.4 1.2 1.3c-2 2.2-4.8 3.2-9.4 3z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M6.3 15.8C7.5 9.5 11.5 4.5 20.5 3c.6 4-.9 6.9-3.3 8.1l-2.700.4 1.2 1.3c-2 2.2-4.8 3.2-9.4 3M4.3 19.3C7 14 11 9.7 15.5 6.8M10.5 20.5q1.5-1.5 3 0t3 0 3.5-.2"/>',
    "deductive-reasoning": '<rect x="3" y="3.5" width="7.5" height="5.5" rx="1.2" fill="currentColor" fill-opacity=".26" stroke="none"/><rect x="13.5" y="3.5" width="7.5" height="5.5" rx="1.2" fill="currentColor" fill-opacity=".26" stroke="none"/><rect x="3" y="3.5" width="7.5" height="5.5" rx="1.2"/><rect x="13.5" y="3.5" width="7.5" height="5.5" rx="1.2"/><path d="M5.2 6.3h3M15.7 6.3h3M6.7 9v2.5h10.5V9M12 11.5v2.3M10.6 12.7 12 14.1l1.4-1.4" stroke-width="1.5"/><rect x="7" y="15.2" width="10" height="5.8" rx="1.2" fill="currentColor" stroke="none"/>',
    "fallacies": '<g transform="translate(0.6 0.6)"><path d="M0 1.2A1.2 1.2 0 0 1 1.2 0H4.3L3.1 2.1 4.7 3.4 3.5 5.7H3.3L1.4 7.6V5.6A1.3 1.3 0 0 1 0 4.3z" fill="currentColor" stroke="none"/><path d="M5.700.1 8.200.5A1.2 1.2 0 0 1 9.2 1.9L8.8 4.9A1.2 1.2 0 0 1 7.5 5.9L4.7 5.7 6 3.2 4.5 2z" fill="currentColor" stroke="none"/></g><g transform="translate(14.2 0.6)"><path d="M0 1.2A1.2 1.2 0 0 1 1.2 0H4.3L3.1 2.1 4.7 3.4 3.5 5.7H3.3L1.4 7.6V5.6A1.3 1.3 0 0 1 0 4.3z" fill="currentColor" stroke="none"/><path d="M5.700.1 8.200.5A1.2 1.2 0 0 1 9.2 1.9L8.8 4.9A1.2 1.2 0 0 1 7.5 5.9L4.7 5.7 6 3.2 4.5 2z" fill="currentColor" stroke="none"/></g><g transform="translate(7.4 8.3)"><path d="M0 1.2A1.2 1.2 0 0 1 1.2 0H4.3L3.1 2.1 4.7 3.4 3.5 5.7H3.3L1.4 7.6V5.6A1.3 1.3 0 0 1 0 4.3z" fill="currentColor" stroke="none"/><path d="M5.700.1 8.200.5A1.2 1.2 0 0 1 9.2 1.9L8.8 4.9A1.2 1.2 0 0 1 7.5 5.9L4.7 5.7 6 3.2 4.5 2z" fill="currentColor" stroke="none"/></g><g transform="translate(0.6 16)"><path d="M0 1.2A1.2 1.2 0 0 1 1.2 0H4.3L3.1 2.1 4.7 3.4 3.5 5.7H3.3L1.4 7.6V5.6A1.3 1.3 0 0 1 0 4.3z" fill="currentColor" stroke="none"/><path d="M5.700.1 8.200.5A1.2 1.2 0 0 1 9.2 1.9L8.8 4.9A1.2 1.2 0 0 1 7.5 5.9L4.7 5.7 6 3.2 4.5 2z" fill="currentColor" stroke="none"/></g><g transform="translate(14.2 16)"><path d="M0 1.2A1.2 1.2 0 0 1 1.2 0H4.3L3.1 2.1 4.7 3.4 3.5 5.7H3.3L1.4 7.6V5.6A1.3 1.3 0 0 1 0 4.3z" fill="currentColor" stroke="none"/><path d="M5.700.1 8.200.5A1.2 1.2 0 0 1 9.2 1.9L8.8 4.9A1.2 1.2 0 0 1 7.5 5.9L4.7 5.7 6 3.2 4.5 2z" fill="currentColor" stroke="none"/></g>',
    "abductive-reasoning": '<path d="M9 16.3c0-1.9-3-3.4-3-7a6 6 0 0 1 12 0c0 3.6-3 5.1-3 7z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M9 16.3c0-1.9-3-3.4-3-7a6 6 0 0 1 12 0c0 3.6-3 5.1-3 7zM9.3 18.6h5.4M10.5 21h3M10.7 16V11.5L9.3 9.3l1.5 1L12 9l1.2 1.3 1.5-1-1.4 2.2V16"/>',
    "testing-hypotheses": '<path d="M7.4 14.5h9.2l2.5 4.1a1.5 1.5 0 0 1-1.3 2.2H6.2a1.5 1.5 0 0 1-1.3-2.2z" fill="currentColor" fill-opacity=".45" stroke="none"/><path d="M9.5 3.5V10.5L4.9 18.6a1.5 1.5 0 0 0 1.3 2.2h11.6a1.5 1.5 0 0 0 1.3-2.2L14.5 10.5V3.5M8 3.5h8M7.3 14.5h9.4"/><circle cx="10" cy="17.7" r="0.8" fill="currentColor" stroke="none"/><circle cx="13.7" cy="16.7" r="0.6" fill="currentColor" stroke="none"/><circle cx="12.3" cy="12" r="0.7" fill="currentColor" stroke="none"/>',
    "correlation-causation": '<path d="M4 4v16h16"/><circle cx="8" cy="15.500" r="1" fill="currentColor"/><circle cx="11" cy="13" r="1" fill="currentColor"/><circle cx="12.500" cy="9.500" r="1" fill="currentColor"/><circle cx="16" cy="9" r="1" fill="currentColor"/><circle cx="18.500" cy="5.500" r="1" fill="currentColor"/>',
    "simpsons-paradox": '<path d="M4 4v16h16M7 12l4-3.500M13.500 17l4.500-3.500"/><path d="M6.500 6.500 19 17.500" stroke-dasharray="1.500 2.800"/>',
    "base-rates": '<circle cx="4.3" cy="4.6" r="1.9" fill="currentColor" fill-opacity=".5" stroke="none"/><path d="M1.1 10.8c0-2.6 1.3-3.8 3.2-3.8s3.2 1.2 3.2 3.8z" fill="currentColor" fill-opacity=".5" stroke="none"/><circle cx="12" cy="4.6" r="1.9" fill="currentColor" fill-opacity=".5" stroke="none"/><path d="M8.8 10.8c0-2.6 1.3-3.8 3.2-3.8s3.2 1.2 3.2 3.8z" fill="currentColor" fill-opacity=".5" stroke="none"/><circle cx="19.7" cy="4.6" r="1.9" fill="currentColor" fill-opacity=".5" stroke="none"/><path d="M16.5 10.8c0-2.6 1.3-3.8 3.2-3.8s3.2 1.2 3.2 3.8z" fill="currentColor" fill-opacity=".5" stroke="none"/><circle cx="4.3" cy="15" r="1.9" fill="currentColor" fill-opacity=".5" stroke="none"/><path d="M1.1 21.2c0-2.6 1.3-3.8 3.2-3.8s3.2 1.2 3.2 3.8z" fill="currentColor" fill-opacity=".5" stroke="none"/><circle cx="12" cy="15" r="1.9" fill="currentColor" stroke="none"/><path d="M8.8 21.2c0-2.6 1.3-3.8 3.2-3.8s3.2 1.2 3.2 3.8z" fill="currentColor" stroke="none"/><circle cx="19.7" cy="15" r="1.9" fill="currentColor" fill-opacity=".5" stroke="none"/><path d="M16.5 21.2c0-2.6 1.3-3.8 3.2-3.8s3.2 1.2 3.2 3.8z" fill="currentColor" fill-opacity=".5" stroke="none"/>',
    "prosecutors-fallacy": '<g transform="rotate(35 9 8.5)"><path d="M12.2 7.7 22.6 7.4a1.1 1.1 0 0 1 0 2.2L12.2 9.3z" fill="currentColor" stroke="none"/><rect x="5.6" y="3.2" width="6.6" height="10.6" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M5.6 4.5v8M12.4 4.5v8"/><rect x="4.9" y="1.9" width="8.2" height="2.6" rx="1"/><rect x="4.9" y="12.5" width="8.2" height="2.6" rx="1"/><path d="M5.6 7.2h6.8M5.6 9.8h6.8" stroke-width="1.3"/></g><path d="M2.3 21.3h9.4M3.7 21.3v-1.2a.9.9 0 0 1 .9-.9h4.8a.9.9 0 0 1 .9.9v1.2"/>',
    "regression-to-mean": '<path d="M3.500 12h17" stroke-dasharray="1.500 2.800"/><path d="M4 12c1.500-9 3.500-9 5 0s3 6 4.500 0 2.500-3 3.500 0 1.500 1 3 0"/>',
    "survivorship-bias": '<path d="M12 2.8c1.1 0 1.6 1.3 1.6 2.7v3.3l7.7 2.7v2.3l-7.7-.9-.4 4.8 2.9 1.6v1.5L12 20.2l-4.100.6v-1.5l2.9-1.6-.4-4.8-7.700.9v-2.3l7.7-2.7V5.5c0-1.400.5-2.7 1.6-2.7z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M12 2.8c1.1 0 1.6 1.3 1.6 2.7v3.3l7.7 2.7v2.3l-7.7-.9-.4 4.8 2.9 1.6v1.5L12 20.2l-4.100.6v-1.5l2.9-1.6-.4-4.8-7.700.9v-2.3l7.7-2.7V5.5c0-1.400.5-2.7 1.6-2.7z"/><circle cx="5.3" cy="12.1" r="0.75" fill="currentColor" stroke="none"/><circle cx="8" cy="11.3" r="0.75" fill="currentColor" stroke="none"/><circle cx="16.2" cy="11.2" r="0.75" fill="currentColor" stroke="none"/><circle cx="18.9" cy="12.2" r="0.75" fill="currentColor" stroke="none"/><circle cx="12" cy="14.8" r="0.75" fill="currentColor" stroke="none"/>',
    "lateral-reading": '<path d="M8.5 8.5V5.3A1.3 1.3 0 0 1 9.8 4h9.9A1.3 1.3 0 0 1 21 5.3v8.4a1.3 1.3 0 0 1-1.3 1.3H16M8.5 6.8H21"/><rect x="3" y="8.5" width="13" height="12" rx="1.3" fill="currentColor" fill-opacity=".26" stroke="none"/><rect x="3" y="8.5" width="13" height="12" rx="1.3"/><path d="M3 11.5h13M5 10v.1M7 10v.1"/><path d="m6.7 16 2 2 3.7-4"/>',
    "fermi-estimation": '<path d="M7 6.8h10M6.5 3.2h11v3.6h-11z"/><path d="M6.5 3.2h11v3.6h-11z" fill="currentColor" fill-opacity=".26" stroke="none"/><path d="M7.5 6.8c0 1.7-2.5 1.7-2.5 4.2v8A1.8 1.8 0 0 0 6.8 20.8h10.4A1.8 1.8 0 0 0 19 19v-8c0-2.5-2.5-2.5-2.5-4.2"/><circle cx="7.3" cy="18.5" r="1.35" fill="currentColor" stroke="none"/><circle cx="10.4" cy="18.6" r="1.35" fill="currentColor" fill-opacity=".26" stroke="none" /><circle cx="10.4" cy="18.6" r="1.2" stroke-width="1"/><circle cx="13.6" cy="18.5" r="1.35" fill="currentColor" fill-opacity=".26" stroke="none" /><circle cx="13.6" cy="18.5" r="1.2" stroke-width="1"/><circle cx="16.7" cy="18.6" r="1.35" fill="currentColor" stroke="none"/><circle cx="8.8" cy="15.8" r="1.35" fill="currentColor" fill-opacity=".26" stroke="none" /><circle cx="8.8" cy="15.8" r="1.2" stroke-width="1"/><circle cx="12" cy="15.9" r="1.35" fill="currentColor" fill-opacity=".26" stroke="none" /><circle cx="12" cy="15.9" r="1.2" stroke-width="1"/><circle cx="15.2" cy="15.8" r="1.35" fill="currentColor" stroke="none"/><circle cx="7.2" cy="13.2" r="1.35" fill="currentColor" fill-opacity=".26" stroke="none" /><circle cx="7.2" cy="13.2" r="1.2" stroke-width="1"/><circle cx="10.4" cy="13.1" r="1.35" fill="currentColor" fill-opacity=".26" stroke="none" /><circle cx="10.4" cy="13.1" r="1.2" stroke-width="1"/><circle cx="13.7" cy="13.2" r="1.35" fill="currentColor" stroke="none"/>'
  };
  function icon(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + I[n] + "</svg>"; }
  function drawing(l) { return LESSON[l.id] || I[TALIST.fields.filter(function (f) { return f.id === l.field; })[0].icon]; }
  function lessonIcon(l) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + drawing(l) + "</svg>"; }

  /* ---------- knowledge map: one pin per lesson, joined by the thread of the recommended path ---------- */
  function curve(p, only) { // the whole thread, or just the segment that starts at pin `only`
    var from = only === undefined ? 0 : only, to = only === undefined ? p.length - 1 : only + 1, d = "M" + p[from].join(" ");
    for (var i = from; i < to; i++) {
      var a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c, k = 6;
      d += "C" + [b[0] + (c[0] - a[0]) / k, b[1] + (c[1] - a[1]) / k, c[0] - (e[0] - b[0]) / k, c[1] - (e[1] - b[1]) / k, c[0], c[1]].map(function (n) { return n.toFixed(1); }).join(" ");
    }
    return d;
  }
  var RELATED = [["inattentional-blindness", "traces"], ["reconstructive-memory", "hindsight-bias"], ["confirmation-bias", "testing-hypotheses"], ["availability-heuristic", "base-rates"], ["fundamental-attribution", "reading-faces"], ["conformity", "lateral-reading"], ["observational-reasoning", "abductive-reasoning"], ["cold-reading", "base-rates"], ["strangers-faces", "reconstructive-memory"], ["anchoring", "fermi-estimation"], ["writing-style", "prosecutors-fallacy"], ["asking-questions", "reconstructive-memory"]];
  function place(big) { // every stage gets its own band, and the path winds through them from side to side
    var y = big ? 18 : 24, right = true, at = {}, names = [], n = 0;
    TALIST.stages.forEach(function (st, s) {
      var L = TALIST.lessons.filter(function (l) { return l.stage === s; }), rows = Math.ceil(L.length / 7), per = Math.ceil(L.length / rows);
      if (big) { names.push([st.name, y, s && right]); y += 34; }
      for (var r = 0; r < rows; r++) {
        var row = L.slice(r * per, r * per + per), gap = 296 / Math.max(5, row.length - 1);
        row.forEach(function (l, i) { var x = 32 + i * gap; n++; at[l.id] = [Math.round(right ? x : 360 - x), Math.round(y + (big ? 8 : 6) * Math.sin(n * 2.4))]; });
        right = !right; y += big ? 62 : 36;
      }
    });
    return { at: at, names: names, h: y - (big ? 26 : 12) };
  }
  function map(links) {
    var L = TALIST.lessons, S = TALIST.store, next = S.nextLesson(), P = place(links), at = P.at, pts = L.map(function (l) { return at[l.id]; });
    var s = '<svg class="map' + (links ? " map-big" : "") + '" viewBox="' + (links ? "0 0 360 " + P.h : "14 6 332 " + (P.h - 6)) + '" ' + (links ? 'role="group" aria-label="' + TALIST.T("Knowledge map") + '"' : 'aria-hidden="true"') + ">";
    s += RELATED.map(function (r) { var a = at[r[0]], b = at[r[1]]; return '<path class="rel" d="M' + a.join(" ") + "L" + b.join(" ") + '"/>'; }).join("");
    s += '<path class="thread" d="' + curve(pts) + '"/>';
    for (var i = 0; i < L.length - 1; i++) if (S.isDone(L[i].id) && S.isDone(L[i + 1].id)) s += '<path class="thread on" d="' + curve(pts, i) + '"/>';
    if (links) s += P.names.map(function (t) { return '<text x="' + (t[2] ? '339" text-anchor="end' : 21) + '" y="' + t[1] + '">' + t[0] + "</text>"; }).join("");
    s += L.map(function (l) {
      var done = S.isDone(l.id), is = done ? "done" : l === next ? "next" : "", x = at[l.id][0], y = at[l.id][1], r = links ? 14.5 : 6;
      var pin = (is === "next" ? '<circle class="halo" cx="' + x + '" cy="' + y + '" r="' + (r + 6) + '"/>' : "") + '<circle class="pin ' + is + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>' +
        (links ? '<g class="mark ' + is + '" transform="translate(' + (x - 8.4) + " " + (y - 8.4) + ') scale(.7)">' + drawing(l) + "</g>" : "");
      return links ? '<a href="#/lesson/' + l.id + '" aria-label="' + l.title + (done ? ", " + TALIST.T("completed") : l === next ? ", " + TALIST.T("next lesson") : "") + '"><title>' + l.title + '</title><circle class="hit" cx="' + x + '" cy="' + y + '" r="21"/>' + pin + "</a>" : pin;
    }).join("");
    return s + "</svg>";
  }

  /* ---------- observation tray ---------- */
  var D = "#1b1410"; // detail colour
  var things = {
    key: '<circle cx="19" cy="32" r="12" fill="C"/><circle cx="17" cy="32" r="4.500" fill="' + D + '"/><path d="M30 29h27v6h-5v7h-6v-7h-4v5h-6v-5h-6z" fill="C"/>',
    cup: '<path d="M46 26h4a8 8 0 0 1 0 17h-5" fill="none" stroke="C" stroke-width="5"/><path d="M12 19h36v20a12 12 0 0 1-12 12H24a12 12 0 0 1-12-12z" fill="C"/><ellipse cx="30" cy="19" rx="18" ry="4.500" fill="' + D + '" opacity=".75"/>',
    book: '<path d="M14 10h34a3 3 0 0 1 3 3v41H17a4 4 0 0 1-4-4V11z" fill="C"/><path d="M17 47h34v7H17a3.500 3.500 0 0 1 0-7z" fill="#f4ecd8"/><path d="M22 19h20M22 26h13" stroke="' + D + '" stroke-width="3" stroke-linecap="round" opacity=".6"/>',
    watch: '<path d="M24 4h16l2 14H22zM22 46h20l-2 14H24z" fill="C"/><circle cx="32" cy="32" r="17" fill="C"/><circle cx="32" cy="32" r="12.500" fill="#f4ecd8"/><path d="M32 24v8l6 4" fill="none" stroke="' + D + '" stroke-width="3" stroke-linecap="round"/>',
    button: '<circle cx="32" cy="32" r="21" fill="C"/><circle cx="32" cy="32" r="14.500" fill="none" stroke="' + D + '" stroke-width="2" opacity=".35"/><g fill="' + D + '"><circle cx="27" cy="27" r="3"/><circle cx="37" cy="27" r="3"/><circle cx="27" cy="37" r="3"/><circle cx="37" cy="37" r="3"/></g>',
    envelope: '<rect x="7" y="15" width="50" height="34" rx="3" fill="C"/><path d="m8 17 24 19 24-19" fill="none" stroke="' + D + '" stroke-width="3" stroke-linejoin="round" opacity=".6"/>',
    candle: '<path d="M32 5c5 6 6 9 6 11.500a6 6 0 0 1-12 0C26 14 27 11 32 5z" fill="#ffb84d"/><rect x="24" y="24" width="16" height="30" rx="2" fill="C"/><path d="M14 54h36v4H14z" fill="#b9a488"/><path d="M32 20v5" stroke="' + D + '" stroke-width="2"/>',
    glasses: '<g fill="none" stroke="C" stroke-width="5"><circle cx="18" cy="35" r="11"/><circle cx="46" cy="35" r="11"/><path d="M29 33c2-2 4-2 6 0M7 33 4 22M57 33l3-11"/></g>',
    pen: '<path d="m13 51 4-13L42 13l9 9-25 25z" fill="C"/><path d="m13 51 4-13 9 9z" fill="#f4ecd8"/><path d="m13 51 1.500-5 3.500 3.500z" fill="' + D + '"/><path d="m38 17 9 9" stroke="' + D + '" stroke-width="2" opacity=".5"/>',
    die: '<rect x="12" y="12" width="40" height="40" rx="8" fill="C"/><g fill="' + D + '"><circle cx="22.500" cy="22.500" r="3.600"/><circle cx="41.500" cy="22.500" r="3.600"/><circle cx="32" cy="32" r="3.600"/><circle cx="22.500" cy="41.500" r="3.600"/><circle cx="41.500" cy="41.500" r="3.600"/></g>',
    padlock: '<path d="M21 30V20a11 11 0 0 1 22 0v10" fill="none" stroke="#c4ccd0" stroke-width="5"/><rect x="13" y="28" width="38" height="29" rx="5" fill="C"/><circle cx="32" cy="40" r="4" fill="' + D + '"/><path d="M32 41v8" stroke="' + D + '" stroke-width="3.500" stroke-linecap="round"/>',
    apple: '<path d="M32 21c-4-5-20-5-20 11 0 12 8 24 14 24 3 0 4-1.500 6-1.500S35 56 38 56c6 0 14-12 14-24 0-16-16-16-20-11z" fill="C"/><path d="M32 20c0-6 2-10 6-13" fill="none" stroke="#8a5a34" stroke-width="3.500" stroke-linecap="round"/>',
    umbrella: '<path d="M6 34C7 18 18 9 32 9s25 9 26 25c-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0-4-4-9-4-13 0z" fill="C"/><path d="M32 6v43a6 6 0 0 0 12 0" fill="none" stroke="#d8c7a6" stroke-width="3.500" stroke-linecap="round"/>',
    bell: '<path d="M32 8a4 4 0 0 1 4 4c8 2 12 8 12 17 0 9 3 12 6 15H10c3-3 6-6 6-15 0-9 4-15 12-17a4 4 0 0 1 4-4z" fill="C"/><path d="M25 48a7 7 0 0 0 14 0z" fill="' + D + '" stroke="C" stroke-width="2"/>'
  };
  var colours = { red: "#e8604f", blue: "#57a3f0", yellow: "#f3c94c", green: "#4fc98d", white: "#f3efe4" };
  function thing(name, colour) { return '<svg viewBox="0 0 64 64" aria-hidden="true">' + things[name].replace(/"C"/g, '"' + colours[colour] + '"') + "</svg>"; }

  /* ---------- portraits for Names and faces ---------- */
  var SKIN = ["#f3cfb3", "#e2ad86", "#c68a5f", "#94603d", "#6b432b"], HAIR = ["#2a1d18", "#5b3a26", "#a5672f", "#d9b066", "#b0492a", "#b9b9b4"], WEAR = ["#d9695b", "#5a90cf", "#d8a83f", "#57a884", "#8c74b8", "#c9c2b2"], WALL = ["#2c5a4a", "#574a2c", "#2f4d63", "#593a3a", "#48405f"];
  var CAP = "M31 55c-3-25 11-37 29-37s32 12 29 37c-3-11-9-18-14-21-10 4-20 4-30 0-5 3-11 10-14 21z";
  var STYLES = { // [behind the head, in front of it]
    long: ['<path d="M27 58c-3-30 13-44 33-44s36 14 33 44l3 46H24z"/>', '<path d="M60 22C42 25 34 38 32 60c-6-26 8-43 28-43s34 17 28 43C86 38 78 25 60 22z"/>'],
    bob: ['<path d="M25 56c0-28 15-41 35-41s35 13 35 41v26c0 6-7 7-11 4H36c-4 3-11 2-11-4z"/>', '<path d="M32 52c1-22 12-31 28-31s27 9 28 31c-17-9-39-9-56 0z"/>'],
    bun: ['<circle cx="60" cy="12" r="11"/>', '<path d="M31 55c-1-24 11-36 29-36s30 12 29 36c-4-14-13-22-29-22s-25 8-29 22z"/>'],
    pony: ['<path d="M84 26c20 2 26 32 14 62-8-8-12-26-14-40z"/>', '<path d="M31 55c-1-24 11-36 29-36s30 12 29 36c-6-13-10-17-20-21-14 8-30 6-38 21z"/>'],
    afro: ['<circle cx="60" cy="44" r="38"/>', '<path d="M32 52c0-20 10-28 28-28s28 8 28 28c-8-10-16-13-28-13s-20 3-28 13z"/>'],
    short: ["", '<path d="' + CAP + '"/>'],
    side: ["", '<path d="M30 58c-5-28 11-42 31-42 22 0 33 15 28 42-3-10-6-17-11-21-14 5-28 4-36-1-6 5-10 12-12 22z"/>'],
    curls: ["", '<circle cx="36" cy="38" r="9"/><circle cx="44" cy="27" r="10"/><circle cx="57" cy="22" r="10"/><circle cx="71" cy="24" r="10"/><circle cx="82" cy="34" r="10"/><circle cx="87" cy="46" r="6"/><circle cx="33" cy="48" r="6"/>'],
    bald: ["", '<path d="M31 60c-4-8-3-16 0-20 2 6 2 12 2 18zM89 60c4-8 3-16 0-20-2 6-2 12-2 18z"/>']
  };
  var ofSex = { f: ["long", "bob", "bun", "pony", "afro"], m: ["short", "side", "curls", "bald", "afro"] };
  function portrait(p) {
    var skin = SKIN[p.skin], hair = HAIR[p.hair], h = STYLES[p.style], ink = "#231a16", old = p.hair === 5;
    return '<svg class="face" viewBox="0 0 120 130" aria-hidden="true"><rect width="120" height="130" fill="' + WALL[p.wall] + '"/><g fill="' + hair + '">' + h[0] + "</g>" +
      '<path d="M12 132c0-25 20-34 48-34s48 9 48 34z" fill="' + WEAR[p.wear] + '"/><path d="M49 80h22v19c-3 9-19 9-22 0z" fill="' + skin + '"/><path d="M49 86c6 7 16 7 22 0v6c-6 6-16 6-22 0z" fill="#0002"/>' +
      '<g fill="' + skin + '"><ellipse cx="31" cy="60" rx="5" ry="8"/><ellipse cx="89" cy="60" rx="5" ry="8"/><path d="M32 52c0-20 12-30 28-30s28 10 28 30c0 24-12 40-28 40S32 76 32 52z"/></g>' +
      (p.beard ? '<path d="M32 58c2 6 5 10 10 11 5-5 31-5 36 0 5-1 8-5 10-11 0 24-12 36-28 36S32 82 32 58z" fill="' + hair + '"/>' : "") +
      '<g fill="' + hair + '">' + h[1] + "</g>" +
      '<g fill="none" stroke="' + (old ? "#8d8d88" : p.hair === 3 ? "#a37c3a" : hair) + '" stroke-width="3" stroke-linecap="round"><path d="M42 50c3-3 8-3 11-1M67 49c3-2 8-2 11 1"/></g><g fill="' + ink + '"><circle cx="48" cy="58" r="3.200"/><circle cx="72" cy="58" r="3.200"/></g>' +
      '<path d="M60 60c-1 5-4 8-3 10 1 1.500 4 1.500 6 .5" fill="none" stroke="#0005" stroke-width="2.200" stroke-linecap="round"/><path d="' + (p.smile ? "M50 78c5 6 15 6 20 0z" : "M51 79c5 3 13 3 18 0") + '" fill="' + (p.smile ? "#fff" : "none") + '" stroke="' + (p.beard ? "#e6b8a4" : "#8c3f37") + '" stroke-width="2.400" stroke-linecap="round" stroke-linejoin="round"/>' +
      (p.glasses ? '<g fill="#ffffff1f" stroke="' + ink + '" stroke-width="2.600"><circle cx="47" cy="59" r="10"/><circle cx="73" cy="59" r="10"/><path d="M57 58c2-1.500 4-1.500 6 0M37 57l-6-2M83 57l6-2" fill="none"/></g>' : "") +
      (p.rings ? '<g fill="#f3c94c"><circle cx="31" cy="71" r="3"/><circle cx="89" cy="71" r="3"/></g>' : "") + "</svg>";
  }
  function crowd(n) { // n people who can be told apart: no two share a hairstyle and hair colour
    var out = [], seen = {}, rnd = function (k) { return Math.floor(Math.random() * k); };
    while (out.length < n) {
      var sex = Math.random() < .5 ? "f" : "m", style = ofSex[sex][rnd(5)], hair = rnd(6), key = style + (style === "bald" ? "" : hair), same = out.filter(function (o) { return o.style === style; }).length;
      if (seen[key] || same > (n > 5 ? 1 : 0)) continue; seen[key] = true;
      out.push({ sex: sex, style: style, hair: hair, skin: rnd(5), wear: rnd(6), wall: (out.length + rnd(2)) % 5, beard: sex === "m" && Math.random() < .45, glasses: Math.random() < .35, smile: Math.random() < .5, rings: sex === "f" && Math.random() < .4 });
    }
    return out;
  }
  var sample = [{ style: "bob", hair: 4, skin: 0, wear: 3, wall: 2, glasses: true }, { style: "short", hair: 0, skin: 3, wear: 2, wall: 0, beard: true, smile: true }, { style: "bun", hair: 5, skin: 1, wear: 4, wall: 1, rings: true }];

  TALIST.art = { portrait: portrait, crowd: crowd, sample: sample, icon: icon, lessonIcon: lessonIcon, map: map, thing: thing, things: Object.keys(things), colours: Object.keys(colours) };
})();
