/* ZFX | adapted from TermHub by Yaoyao (Freax) Qian, 2026. GPL-3.0-only. See the credits in index.html. */
(() => {
  // node_modules/lucide/dist/esm/defaultAttributes.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var defaultAttributes = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    "stroke-width": 2,
    "stroke-linecap": "round",
    "stroke-linejoin": "round"
  };

  // node_modules/lucide/dist/esm/createElement.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var createSVGElement = ([tag, attrs, children]) => {
    const element = document.createElementNS("http://www.w3.org/2000/svg", tag);
    Object.keys(attrs).forEach((name) => {
      element.setAttribute(name, String(attrs[name]));
    });
    if (children?.length) {
      children.forEach((child) => {
        const childElement = createSVGElement(child);
        element.appendChild(childElement);
      });
    }
    return element;
  };
  var createElement = (iconNode, customAttrs = {}) => {
    const tag = "svg";
    const attrs = {
      ...defaultAttributes,
      ...customAttrs
    };
    return createSVGElement([tag, attrs, iconNode]);
  };

  // node_modules/lucide/dist/esm/icons/arrow-up-right.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ArrowUpRight = [
    ["path", { d: "M7 7h10v10" }],
    ["path", { d: "M7 17 17 7" }]
  ];

  // node_modules/lucide/dist/esm/icons/arrow-up.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ArrowUp = [
    ["path", { d: "m5 12 7-7 7 7" }],
    ["path", { d: "M12 19V5" }]
  ];

  // node_modules/lucide/dist/esm/icons/award.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Award = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526"
      }
    ],
    ["circle", { cx: "12", cy: "8", r: "6" }]
  ];

  // node_modules/lucide/dist/esm/icons/bot.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Bot = [
    ["path", { d: "M12 8V4H8" }],
    ["rect", { width: "16", height: "12", x: "4", y: "8", rx: "2" }],
    ["path", { d: "M2 14h2" }],
    ["path", { d: "M20 14h2" }],
    ["path", { d: "M15 13v2" }],
    ["path", { d: "M9 13v2" }]
  ];

  // node_modules/lucide/dist/esm/icons/box.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Box = [
    [
      "path",
      {
        d: "M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z"
      }
    ],
    ["path", { d: "m3.3 7 8.7 5 8.7-5" }],
    ["path", { d: "M12 22V12" }]
  ];

  // node_modules/lucide/dist/esm/icons/brain-circuit.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var BrainCircuit = [
    [
      "path",
      { d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" }
    ],
    ["path", { d: "M9 13a4.5 4.5 0 0 0 3-4" }],
    ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5" }],
    ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396" }],
    ["path", { d: "M6 18a4 4 0 0 1-1.967-.516" }],
    ["path", { d: "M12 13h4" }],
    ["path", { d: "M12 18h6a2 2 0 0 1 2 2v1" }],
    ["path", { d: "M12 8h8" }],
    ["path", { d: "M16 8V5a2 2 0 0 1 2-2" }],
    ["circle", { cx: "16", cy: "13", r: ".5" }],
    ["circle", { cx: "18", cy: "3", r: ".5" }],
    ["circle", { cx: "20", cy: "21", r: ".5" }],
    ["circle", { cx: "20", cy: "8", r: ".5" }]
  ];

  // node_modules/lucide/dist/esm/icons/car-front.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var CarFront = [
    ["path", { d: "m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8" }],
    ["path", { d: "M7 14h.01" }],
    ["path", { d: "M17 14h.01" }],
    ["rect", { width: "18", height: "8", x: "3", y: "10", rx: "2" }],
    ["path", { d: "M5 18v2" }],
    ["path", { d: "M19 18v2" }]
  ];

  // node_modules/lucide/dist/esm/icons/chart-no-axes-combined.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ChartNoAxesCombined = [
    ["path", { d: "M12 16v5" }],
    ["path", { d: "M16 14v7" }],
    ["path", { d: "M20 10v11" }],
    ["path", { d: "m22 3-8.646 8.646a.5.5 0 0 1-.708 0L9.354 8.354a.5.5 0 0 0-.707 0L2 15" }],
    ["path", { d: "M4 18v3" }],
    ["path", { d: "M8 14v7" }]
  ];

  // node_modules/lucide/dist/esm/icons/chevron-down.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ChevronDown = [["path", { d: "m6 9 6 6 6-6" }]];

  // node_modules/lucide/dist/esm/icons/chevron-right.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ChevronRight = [["path", { d: "m9 18 6-6-6-6" }]];

  // node_modules/lucide/dist/esm/icons/chevron-left.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ChevronLeft = [["path", { d: "m15 18-6-6 6-6" }]];

  // node_modules/lucide/dist/esm/icons/chevrons-down-up.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ChevronsDownUp = [
    ["path", { d: "m7 20 5-5 5 5" }],
    ["path", { d: "m7 4 5 5 5-5" }]
  ];

  // node_modules/lucide/dist/esm/icons/chevrons-up-down.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ChevronsUpDown = [
    ["path", { d: "m7 15 5 5 5-5" }],
    ["path", { d: "m7 9 5-5 5 5" }]
  ];

  // node_modules/lucide/dist/esm/icons/clapperboard.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Clapperboard = [
    ["path", { d: "m12.296 3.464 3.02 3.956" }],
    ["path", { d: "M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" }],
    ["path", { d: "M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" }],
    ["path", { d: "m6.18 5.276 3.1 3.899" }]
  ];

  // node_modules/lucide/dist/esm/icons/code-xml.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var CodeXml = [
    ["path", { d: "m18 16 4-4-4-4" }],
    ["path", { d: "m6 8-4 4 4 4" }],
    ["path", { d: "m14.5 4-5 16" }]
  ];

  // node_modules/lucide/dist/esm/icons/copy.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Copy = [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" }]
  ];

  // node_modules/lucide/dist/esm/icons/cpu.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Cpu = [
    ["path", { d: "M12 20v2" }],
    ["path", { d: "M12 2v2" }],
    ["path", { d: "M17 20v2" }],
    ["path", { d: "M17 2v2" }],
    ["path", { d: "M2 12h2" }],
    ["path", { d: "M2 17h2" }],
    ["path", { d: "M2 7h2" }],
    ["path", { d: "M20 12h2" }],
    ["path", { d: "M20 17h2" }],
    ["path", { d: "M20 7h2" }],
    ["path", { d: "M7 20v2" }],
    ["path", { d: "M7 2v2" }],
    ["rect", { x: "4", y: "4", width: "16", height: "16", rx: "2" }],
    ["rect", { x: "8", y: "8", width: "8", height: "8", rx: "1" }]
  ];

  // node_modules/lucide/dist/esm/icons/download.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Download = [
    ["path", { d: "M12 15V3" }],
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }],
    ["path", { d: "m7 10 5 5 5-5" }]
  ];

  // node_modules/lucide/dist/esm/icons/expand.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Expand = [
    ["path", { d: "m15 15 6 6" }],
    ["path", { d: "m15 9 6-6" }],
    ["path", { d: "M21 16v5h-5" }],
    ["path", { d: "M21 8V3h-5" }],
    ["path", { d: "M3 16v5h5" }],
    ["path", { d: "m3 21 6-6" }],
    ["path", { d: "M3 8V3h5" }],
    ["path", { d: "M9 9 3 3" }]
  ];

  // node_modules/lucide/dist/esm/icons/fish.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Fish = [
    [
      "path",
      {
        d: "M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z"
      }
    ],
    ["path", { d: "M18 12v.5" }],
    ["path", { d: "M16 17.93a9.77 9.77 0 0 1 0-11.86" }],
    [
      "path",
      {
        d: "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33"
      }
    ],
    ["path", { d: "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4" }],
    ["path", { d: "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98" }]
  ];

  // node_modules/lucide/dist/esm/icons/git-commit-vertical.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var GitCommitVertical = [
    ["path", { d: "M12 3v6" }],
    ["circle", { cx: "12", cy: "12", r: "3" }],
    ["path", { d: "M12 15v6" }]
  ];

  // node_modules/lucide/dist/esm/icons/graduation-cap.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var GraduationCap = [
    [
      "path",
      {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z"
      }
    ],
    ["path", { d: "M22 10v6" }],
    ["path", { d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5" }]
  ];

  // node_modules/lucide/dist/esm/icons/list.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var List = [
    ["path", { d: "M3 5h.01" }],
    ["path", { d: "M3 12h.01" }],
    ["path", { d: "M3 19h.01" }],
    ["path", { d: "M8 5h13" }],
    ["path", { d: "M8 12h13" }],
    ["path", { d: "M8 19h13" }]
  ];

  // node_modules/lucide/dist/esm/icons/mail.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Mail = [
    ["path", { d: "m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" }],
    ["rect", { x: "2", y: "4", width: "20", height: "16", rx: "2" }]
  ];

  // node_modules/lucide/dist/esm/icons/menu.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Menu = [
    ["path", { d: "M4 5h16" }],
    ["path", { d: "M4 12h16" }],
    ["path", { d: "M4 19h16" }]
  ];

  // node_modules/lucide/dist/esm/icons/moon.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Moon = [
    [
      "path",
      {
        d: "M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401"
      }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/pause.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Pause = [
    ["rect", { x: "14", y: "3", width: "5", height: "18", rx: "1" }],
    ["rect", { x: "5", y: "3", width: "5", height: "18", rx: "1" }]
  ];

  // node_modules/lucide/dist/esm/icons/phone.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Phone = [
    [
      "path",
      {
        d: "M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
      }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/play.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Play = [
    [
      "path",
      { d: "M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z" }
    ]
  ];

  // node_modules/lucide/dist/esm/icons/search.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Search = [
    ["path", { d: "m21 21-4.34-4.34" }],
    ["circle", { cx: "11", cy: "11", r: "8" }]
  ];

  // node_modules/lucide/dist/esm/icons/sun.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Sun = [
    ["circle", { cx: "12", cy: "12", r: "4" }],
    ["path", { d: "M12 2v2" }],
    ["path", { d: "M12 20v2" }],
    ["path", { d: "m4.93 4.93 1.41 1.41" }],
    ["path", { d: "m17.66 17.66 1.41 1.41" }],
    ["path", { d: "M2 12h2" }],
    ["path", { d: "M20 12h2" }],
    ["path", { d: "m6.34 17.66-1.41 1.41" }],
    ["path", { d: "m19.07 4.93-1.41 1.41" }]
  ];

  // node_modules/lucide/dist/esm/icons/terminal.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Terminal = [
    ["path", { d: "M12 19h8" }],
    ["path", { d: "m4 17 6-6-6-6" }]
  ];

  // node_modules/lucide/dist/esm/icons/trophy.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var Trophy = [
    ["path", { d: "M10 14.66v1.626a2 2 0 0 1-.976 1.696A5 5 0 0 0 7 21.978" }],
    ["path", { d: "M14 14.66v1.626a2 2 0 0 0 .976 1.696A5 5 0 0 1 17 21.978" }],
    ["path", { d: "M18 9h1.5a1 1 0 0 0 0-5H18" }],
    ["path", { d: "M4 22h16" }],
    ["path", { d: "M6 9a6 6 0 0 0 12 0V3a1 1 0 0 0-1-1H7a1 1 0 0 0-1 1z" }],
    ["path", { d: "M6 9H4.5a1 1 0 0 1 0-5H6" }]
  ];

  // node_modules/lucide/dist/esm/icons/university.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var University = [
    ["path", { d: "M14 21v-3a2 2 0 0 0-4 0v3" }],
    ["path", { d: "M18 12h.01" }],
    ["path", { d: "M18 16h.01" }],
    [
      "path",
      {
        d: "M22 7a1 1 0 0 0-1-1h-2a2 2 0 0 1-1.143-.359L13.143 2.36a2 2 0 0 0-2.286-.001L6.143 5.64A2 2 0 0 1 5 6H3a1 1 0 0 0-1 1v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2z"
      }
    ],
    ["path", { d: "M6 12h.01" }],
    ["path", { d: "M6 16h.01" }],
    ["circle", { cx: "12", cy: "10", r: "2" }]
  ];

  // node_modules/lucide/dist/esm/icons/x.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var X = [
    ["path", { d: "M18 6 6 18" }],
    ["path", { d: "m6 6 12 12" }]
  ];

  // node_modules/lucide/dist/esm/icons/zoom-in.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ZoomIn = [
    ["circle", { cx: "11", cy: "11", r: "8" }],
    ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }],
    ["line", { x1: "11", x2: "11", y1: "8", y2: "14" }],
    ["line", { x1: "8", x2: "14", y1: "11", y2: "11" }]
  ];

  // node_modules/lucide/dist/esm/icons/zoom-out.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */
  var ZoomOut = [
    ["circle", { cx: "11", cy: "11", r: "8" }],
    ["line", { x1: "21", x2: "16.65", y1: "21", y2: "16.65" }],
    ["line", { x1: "8", x2: "14", y1: "11", y2: "11" }]
  ];

  // node_modules/lucide/dist/esm/lucide.js
  /**
   * @license lucide v0.577.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   */

  // src/palette.ts
  var terminalPalette = {
    /** 7-color rainbow bar palette */
    rainbow: ["#bf616a", "#d08770", "#ebcb8b", "#a3be8c", "#88c0d0", "#5e81ac", "#b48ead"],
    /** All semantic terminal colors, dark/light variants */
    colors: (dk) => ({
      bg: dk ? "#2e3440" : "#f8f9fc",
      text: dk ? "#eceff4" : "#2b3648",
      header: dk ? "#3b4252" : "#eaeef6",
      border: dk ? "#4c566a" : "#cbd5e1",
      prompt: dk ? "#a3be8c" : "#36805a",
      command: dk ? "#88c0d0" : "#2a769c",
      param: dk ? "#b48ead" : "#9a56a2",
      info: dk ? "#81a1c1" : "#5079ad",
      highlight: dk ? "#ebcb8b" : "#c47d46",
      error: dk ? "#bf616a" : "#b91c1c",
      success: dk ? "#a3be8c" : "#34744e",
      warning: dk ? "#d08770" : "#b35a2e",
      secondary: dk ? "#9099ab" : "#556582",
      muted: dk ? "#627089" : "#9bb0ca",
      /** Touch bar background */
      touchBar: dk ? "#252b35" : "#e2e6ee",
      /** Tab bar background */
      tabBar: dk ? "#333a47" : "#e4e9f2"
    })
  };

  // src/art.js
  var reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function makeSea(canvas) {
    const ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
    ctx.imageSmoothingEnabled = false;
    let seed = 23;
    const rand = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    const rect = (c, x, y, w, h) => {
      ctx.fillStyle = c;
      ctx.fillRect(Math.round(x), Math.round(y), w, h);
    };
    function poly(c, ...p) {
      ctx.fillStyle = c;
      for (let y = Math.min(...p.filter((_, i) => i % 2)); y < Math.max(...p.filter((_, i) => i % 2)); y++) {
        const xs = [];
        for (let i = 0, j = p.length - 2; i < p.length; j = i, i += 2) {
          let a = p[i + 1], b = p[j + 1];
          if (a <= y && b > y || b <= y && a > y) xs.push(Math.round(p[i] + (y + 0.5 - a) * (p[j] - p[i]) / (b - a)));
        }
        xs.sort((a, b) => a - b);
        for (let n = 0; n < xs.length; n += 2) ctx.fillRect(xs[n], y, xs[n + 1] - xs[n], 1);
      }
    }
    function disk(c, x, y, r) {
      for (let i = -r; i <= r; i++) {
        let d = Math.round(Math.sqrt(r * r - i * i));
        rect(c, x - d, y + i, 2 * d + 1, 1);
      }
    }
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    ["#337ea2", "#135684", "#103461", "#11274c", "#07172f"].forEach((c, i) => grad.addColorStop(i / 4, c));
    rect(grad, 0, 0, W, H);
    for (let i = 0; i < 19; i++) {
      const x = Math.round(rand() * 240);
      poly(i % 3 ? "#74ffff0b" : "#90fff817", x, 0, x + 2 + Math.ceil(rand() * 19), 0, x - 47, 98, x - 57, 102);
    }
    for (let i = 0; i < 118; i++) rect(i % 2 ? "#90e4ff44" : "#5af4ff20", rand() * 176, rand() ** 3 * 19, 1 + Math.floor(rand() * 21), 1);
    for (let i = 0; i < 390; i++) rect(i % 3 ? "#79d2ef40" : "#aaffff70", rand() * 176, rand() * 132, 1, 1);
    for (const [x, y] of [[18, 43], [32, 37], [10, 36], [24, 32], [153, 82], [166, 87], [158, 91], [114, 27], [123, 23]]) {
      rect("#0a3759", x, y, 5, 2);
      rect("#0a3759", x + 2, y - 1, 2, 1);
      rect("#0a3759", x + 5, y, 1, 1);
      rect("#0a3759", x + 6, y - 1, 1, 3);
    }
    function branch(x, y, h, col, bright) {
      let dx = 0;
      const w = 1 + Math.floor(2 * rand());
      for (let i = 0; i < h; i++) {
        if (i % 3 === 0) dx += Math.round(rand() * 2) - 1;
        rect(col, x + dx, y - i, w, 1);
        if (i % 7 === 2) {
          let dir = rand() < 0.5 ? -1 : 1;
          rect(col, x + dx + (dir < 0 ? -3 : 1), y - i, 4, 2);
          rect(col, x + dx + dir * 3, y - i - 4, 2, 5);
          rect(bright, x + dx + dir * 3, y - i - 5, 2, 2);
        }
      }
      rect(bright, x + dx, y - h, w, 2);
    }
    for (let i = 0; i < 55; i++) {
      let x = Math.floor(rand() * 176);
      branch(x, 132, Math.round(14 + rand() * 15 + 27 * (Math.abs(x - 88) / 88) ** 4), "#0a2242", "#12405b");
    }
    for (let x = 0; x < 176; x += 2) rect("#08172f", x, Math.round(114 + Math.sin(x / 19) * 4 + rand() * 6), 2, 28);
    for (let i = 0; i < 75; i++) {
      const x = Math.round(rand() * 176), y = Math.round(117 + rand() * 18);
      rect(i % 3 ? "#193058" : "#234567", x, y, Math.round(1 + rand() * 9), Math.round(rand() * 3));
    }
    for (let i = 0; i < 27; i++) {
      const x = Math.round(rand() * 176);
      branch(x, 135, Math.round(6 + rand() * 17 + 11 * (Math.abs(x - 88) / 88) ** 2), i % 2 ? "#14525e" : "#0e374d", i % 2 ? "#219688" : "#227578");
    }
    for (const [x, h] of [[7, 18], [13, 24], [22, 13], [148, 8], [159, 17], [168, 28]]) branch(x, 132, h, "#bb5266", "#ff997b");
    for (let i = 0; i < 18; i++) branch(Math.round(rand() * 176), 136, Math.round(3 + rand() * 10), "#08172b", "#0c283a");
    const scene = ctx.getImageData(0, 0, W, H);
    const bubbles = Array.from({ length: 31 }, () => [rand() * W, rand() * 125, 3 + rand() * 9, rand() < 0.2 ? 2 : 1]);
    function fish(t) {
      const k = Math.round(Math.sin(t * 3.2) * 4);
      const shell = "#d8edf0", lit = "#fcfdf1", shade = "#6892ac", dark = "#06142a", steel = "#315979", jade = "#24d2e3", gold = "#ffae35", sun = "#ffe678", rust = "#b14e30";
      const edge = (...p) => poly(dark, ...p);
      ctx.save();
      ctx.translate(0, k);
      edge(94, 25, 108, 11, 120, 7, 126, 7, 122, 19, 116, 30, 125, 51, 113, 49, 95, 36);
      poly(gold, 97, 26, 110, 13, 123, 9, 118, 20, 112, 30, 122, 48, 114, 46, 98, 35);
      poly(sun, 102, 24, 112, 13, 123, 9, 119, 14);
      poly(rust, 101, 32, 111, 30, 119, 46, 110, 40);
      poly(steel, 108, 24, 118, 17, 112, 29, 117, 40, 107, 34);
      rect(jade, 109, 27, 3, 6);
      ctx.restore();
      edge(71, 19, 86, 19, 99, 25 + k, 108, 25 + k, 108, 36 + k, 95, 37 + k, 82, 44, 68, 41);
      poly(steel, 87, 23, 106, 27 + k, 106, 33 + k, 87, 40);
      for (let n = 0; n < 3; n++) rect(n === 1 ? gold : jade, 94 + n * 4, 26 + Math.round(k * 0.75) + n, 2, 10 - n * 2);
      edge(34, 16, 47, 3, 59, 0, 76, 0, 68, 8, 72, 17, 50, 21);
      poly(gold, 39, 16, 49, 5, 61, 2, 72, 2, 65, 9, 68, 17);
      poly(sun, 42, 14, 49, 5, 61, 2, 72, 2, 67, 4, 53, 7);
      poly(rust, 48, 16, 58, 8, 62, 8, 60, 13, 66, 16);
      edge(51, 44, 82, 40, 78, 53, 89, 64, 73, 62, 57, 56);
      poly(gold, 59, 47, 80, 42, 75, 54, 84, 61, 72, 59, 58, 54);
      poly(rust, 60, 46, 78, 43, 73, 52, 69, 56, 61, 52);
      edge(0, 30, 5, 24, 11, 18, 26, 12, 41, 9, 64, 9, 79, 13, 92, 22, 92, 38, 81, 47, 63, 54, 36, 57, 18, 53, 8, 47, 2, 40);
      poly(shade, 2, 31, 12, 20, 29, 14, 42, 11, 63, 11, 78, 15, 90, 23, 90, 37, 79, 45, 62, 52, 36, 55, 18, 51, 5, 41);
      poly(shell, 2, 31, 12, 20, 29, 14, 42, 11, 63, 11, 77, 15, 87, 23, 84, 34, 75, 42, 53, 47, 28, 50, 13, 45, 4, 39);
      poly(lit, 6, 27, 14, 20, 30, 14, 44, 11, 61, 11, 47, 14, 32, 17, 26, 20);
      poly(gold, 15, 20, 29, 14, 43, 11, 62, 11, 55, 15, 32, 19);
      poly(sun, 24, 17, 41, 11, 57, 11, 44, 13);
      edge(1, 31, 10, 24, 24, 20, 38, 21, 44, 27, 44, 37, 37, 43, 20, 45, 7, 42, 2, 39);
      poly("#0e2e4a", 5, 31, 11, 25, 26, 22, 37, 23, 41, 28, 41, 36, 36, 40, 19, 43, 8, 40);
      poly("#215170", 6, 31, 12, 25, 27, 22, 36, 23, 24, 25, 12, 29);
      disk(dark, 27, 32, 9);
      disk("#057399", 27, 32, 7);
      disk(jade, 27, 32, 5);
      disk("#a3fff4", 26, 31, 3);
      rect(lit, 24, 28, 3, 3);
      rect(jade, 6, 34, 3, 2);
      rect(shade, 11, 38, 5, 1);
      rect(steel, 17, 47, 12, 1);
      rect(shade, 21, 48, 8, 1);
      edge(53, 13, 57, 20, 59, 30, 56, 43, 52, 53, 59, 52, 61, 43, 63, 29, 60, 19, 56, 12);
      poly(steel, 60, 15, 75, 17, 86, 23, 89, 29, 86, 38, 76, 44, 60, 50, 64, 33);
      poly("#b0d5df", 61, 14, 76, 17, 84, 22, 79, 24, 63, 20);
      poly(gold, 63, 20, 80, 23, 88, 28, 87, 34, 75, 39, 62, 42);
      poly(sun, 64, 21, 80, 24, 86, 28, 77, 26, 64, 24);
      for (let i = 0; i < 3; i++) poly(dark, 67 + i * 5, 27, 70 + i * 5, 27, 68 + i * 5, 35, 65 + i * 5, 35);
      rect(jade, 84, 29, 3, 3);
      rect(steel, 48, 21, 3, 2);
      rect(gold, 47, 27, 5, 2);
      rect(gold, 47, 31, 5, 2);
      const j = Math.round(Math.sin(t * 3) * 2);
      edge(39, 41, 50, 37, 61, 41, 70, 55 + j, 70, 60 + j, 55, 56 + j, 41, 48);
      poly(gold, 42, 42, 50, 39, 59, 42, 67, 55 + j, 58, 53 + j, 44, 47);
      poly(sun, 42, 42, 50, 39, 59, 42, 61, 45, 50, 42);
      poly(rust, 49, 46, 57, 47, 67, 57 + j, 55, 53 + j);
      rect(steel, 33, 49, 3, 2);
    }
    return (t, offset) => {
      ctx.putImageData(scene, 0, 0);
      for (let [x, y, s, r] of bubbles) {
        const yy = (y + 124 - t * s % 124) % 124;
        x += Math.sin(t * 1.3 + s) * 2;
        if (r == 2) {
          rect("#86ddef99", x - 1, yy - 2, 3, 1);
          rect("#a8edffcc", x - 2, yy - 1, 1, 3);
          rect("#5cade8aa", x + 2, yy - 1, 1, 3);
          rect("#5cade8aa", x - 1, yy + 2, 3, 1);
        } else rect("#97e7ff99", x, yy, 1, 1);
      }
      ctx.save();
      ctx.translate(25 + Math.round(3 * Math.cos(t * 1.25) + offset.x), 34 + Math.round(3 * Math.sin(t * 2) + offset.y));
      fish(t);
      ctx.restore();
    };
  }
  function makeWaves(canvas) {
    const ctx = canvas.getContext("2d");
    let w, h;
    const size = () => {
      const d = Math.min(1.6, devicePixelRatio);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * d;
      canvas.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    };
    size();
    return (t, o) => {
      if (w !== canvas.clientWidth || h !== canvas.clientHeight) size();
      ctx.clearRect(0, 0, w, h);
      const dark = document.documentElement.dataset.theme === "dark";
      ctx.fillStyle = dark ? "#5ecbe5" : "#2385b4";
      for (let j = 0; j < 41; j++) {
        ctx.globalAlpha = (0.39 - 0.2 * j / 41) * (dark ? 1 : 0.83);
        const u = j / 41;
        for (let i = 0; i < 148; i++) {
          const v = i / 148;
          const x = (0.26 + v * 0.86 - u * 0.1) * w;
          const y = (0.54 + 0.51 * u + 0.3 * Math.cos(v * 6.5 + u * 2.8 + 0.27 * Math.sin(t * 0.37)) + 0.11 * Math.sin(v * 11 + u * 1.2 + t * 0.44)) * h;
          const s = j % 6 === 0 ? 1.65 : 1.12;
          ctx.fillRect(x + o.x * 2, y + o.y * 2, s, s);
        }
      }
    };
  }
  function initArt() {
    const $2 = (s) => document.querySelector(s);
    const tank = $2("#tank"), pause = $2(".pause");
    const sea = makeSea(tank), dots = makeWaves($2("#waves"));
    const hero = $2("#home"), offset = { x: 0, y: 0 }, pointer = { x: 0, y: 0 };
    let paused = reduced.matches, visible = true, frame = 0, previous = 0, t = 0;
    function paint(now) {
      frame = 0;
      if (!visible || document.hidden) return;
      if (!paused && now - previous < 55) {
        queue();
        return;
      }
      if (!paused) t += Math.min(80, now - previous) / 1e3;
      previous = now;
      offset.x += (pointer.x - offset.x) * 0.18;
      offset.y += (pointer.y - offset.y) * 0.18;
      sea(t, offset);
      dots(t, offset);
      if (!paused) queue();
    }
    function queue() {
      if (!frame && visible && !document.hidden) frame = requestAnimationFrame(paint);
    }
    function state() {
      pause.classList.toggle("off", paused);
      pause.title = paused ? "\u64AD\u653E\u63D2\u753B\u52A8\u753B" : "\u6682\u505C\u63D2\u753B\u52A8\u753B";
      pause.setAttribute("aria-label", pause.title);
      queue();
    }
    pause.onclick = () => {
      paused = !paused;
      state();
    };
    reduced.addEventListener("change", () => {
      paused = reduced.matches;
      state();
    });
    hero.addEventListener("pointermove", (e) => {
      const box = hero.getBoundingClientRect();
      pointer.x = 12 * ((e.clientX - box.left) / box.width - 0.5);
      pointer.y = 12 * ((e.clientY - box.top) / box.height - 0.5);
    });
    hero.onpointerleave = () => {
      pointer.x = pointer.y = 0;
    };
    new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      queue();
    }).observe(hero);
    new ResizeObserver(queue).observe(hero);
    document.addEventListener("visibilitychange", queue);
    document.addEventListener("theme", queue);
    state();
  }

  // src/main.js
  var $ = (selector) => document.querySelector(selector);
  var all = (selector) => Array.from(document.querySelectorAll(selector));
  var icons = { search: Search, sun: Sun, moon: Moon, menu: Menu, x: X, grad: GraduationCap, bot: Bot, brain: BrainCircuit, school: University, car: CarFront, download: Download, mail: Mail, phone: Phone, pause: Pause, play: Play, fish: Fish, terminal: Terminal, rows: List, timeline: GitCommitVertical, unfold: ChevronsUpDown, fold: ChevronsDownUp, down: ChevronDown, trophy: Trophy, link: ArrowUpRight, award: Award, code: CodeXml, box: Box, chart: ChartNoAxesCombined, video: Clapperboard, cpu: Cpu, expand: Expand, copy: Copy, up: ArrowUp, left: ChevronLeft, right: ChevronRight, zoomin: ZoomIn, zoomout: ZoomOut };
  function icon(key) {
    return createElement(icons[key], { "aria-hidden": "true", "stroke-width": 1.85 });
  }
  all("[data-i]").forEach((el) => el.replaceWith(icon(el.dataset.i)));
  var root = document.documentElement;
  var header = $("header");
  var menu = $(".menu");
  var nav = all("nav a");
  var theme = $(".theme");
  function applyTheme(mode) {
    root.dataset.theme = mode;
    const dark = mode === "dark";
    theme.title = dark ? "\u5207\u6362\u81F3\u6D45\u8272\u6A21\u5F0F" : "\u5207\u6362\u81F3\u6DF1\u8272\u6A21\u5F0F";
    theme.setAttribute("aria-label", theme.title);
    const colors = terminalPalette.colors(dark);
    root.style.setProperty("--rainbow", "linear-gradient(90deg," + terminalPalette.rainbow.join(",") + ")");
    root.style.setProperty("--prompt", colors.prompt);
    $(".cmd>span").style.color = colors.prompt;
    $('meta[name="theme-color"]').content = dark ? "#0a0f15" : "#f8fafc";
    document.dispatchEvent(new Event("theme"));
  }
  var preferred;
  try {
    preferred = localStorage.getItem("zfx-a-theme");
  } catch {
  }
  applyTheme(preferred === "light" ? "light" : "dark");
  theme.onclick = () => {
    applyTheme(root.dataset.theme === "dark" ? "light" : "dark");
    try {
      localStorage.setItem("zfx-a-theme", root.dataset.theme);
    } catch {
    }
  };
  function setMenu(value) {
    header.classList.toggle("open", value);
    menu.setAttribute("aria-expanded", String(value));
    menu.setAttribute("aria-label", value ? "\u5173\u95ED\u83DC\u5355" : "\u6253\u5F00\u83DC\u5355");
  }
  menu.onclick = () => setMenu(!header.classList.contains("open"));
  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target)) setMenu(false);
  });
  header.addEventListener("focusout", (e) => {
    if (e.relatedTarget && !header.contains(e.relatedTarget)) setMenu(false);
  });
  function spy() {
    const atEnd = scrollY + innerHeight >= root.scrollHeight - 5;
    const current2 = atEnd ? nav.find((a) => a.hash === location.hash && $(a.hash).getBoundingClientRect().top >= header.offsetHeight - 5) || nav.at(-1) : nav.filter((a) => $(a.hash).getBoundingClientRect().top <= innerHeight * 0.32).at(-1) || nav[0];
    nav.forEach((a) => {
      if (a === current2) a.setAttribute("aria-current", "page");
      else a.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", spy, { passive: true });
  window.addEventListener("hashchange", spy);
  window.addEventListener("resize", () => {
    if (innerWidth > 900) setMenu(false);
    spy();
  });
  spy();
  function clock() {
    $("#clock").textContent = (/* @__PURE__ */ new Date()).toTimeString().slice(0, 8);
  }
  clock();
  setInterval(() => {
    if (!document.hidden) clock();
  }, 1e3);
  var terminal = $(".terminal");
  var events = all(".event");
  var filters = all(".filters button");
  var layouts = all(".layouts button");
  var original = events.slice();
  var list = $(".events");
  var expand = $("#expand");
  var visibleEvents = () => events.filter((e) => !e.hidden);
  function updateExpand() {
    const opened = visibleEvents().every((el) => el.querySelector("details").open);
    expand.querySelector("span").textContent = opened ? "\u5168\u90E8\u6536\u8D77" : "\u5168\u90E8\u5C55\u5F00";
    expand.querySelector("svg").replaceWith(icon(opened ? "fold" : "unfold"));
    expand.setAttribute("aria-expanded", String(opened));
  }
  function filter(key) {
    filters.forEach((b) => b.setAttribute("aria-pressed", String(key === b.dataset.show)));
    events.forEach((e) => e.hidden = key !== "all" && e.dataset.status !== key);
    $(".cmd code span").textContent = "--" + { all: "all", live: "ongoing", done: "completed" }[key];
    $("#counter").textContent = visibleEvents().length + " entries";
    updateExpand();
  }
  filters.forEach((b) => b.onclick = () => filter(b.dataset.show));
  layouts.forEach((b) => b.onclick = () => {
    terminal.dataset.view = b.dataset.view;
    layouts.forEach((k) => k.setAttribute("aria-pressed", String(k === b)));
    const order = b.dataset.view === "table" ? original : [...original].sort((a, b2) => b2.dataset.date.localeCompare(a.dataset.date));
    list.append(...order);
  });
  events.forEach((el) => el.querySelector("details").addEventListener("toggle", updateExpand));
  expand.onclick = () => {
    const v = expand.getAttribute("aria-expanded") !== "true";
    visibleEvents().forEach((el) => el.querySelector("details").open = v);
    updateExpand();
  };
  filter("all");
  function go(el) {
    if (el.matches(".cert")) {
      el.click();
      return;
    }
    if (el.matches(".event details")) {
      if (el.closest(".event").hidden) filter("all");
      el.open = true;
    }
    el.classList.add("highlight");
    setTimeout(() => el.classList.remove("highlight"), 2300);
    el.scrollIntoView({ block: el.matches("section") ? "start" : "center" });
  }
  for (const link of all('a[href^="#event-"]')) link.onclick = (e) => {
    e.preventDefault();
    go($(link.hash));
  };
  if (location.hash.startsWith("#event-")) {
    const el = document.getElementById(location.hash.slice(1));
    if (el) go(el);
  }
  for (const dialog of all("dialog")) {
    dialog.querySelector("[data-close]").onclick = () => dialog.close();
    dialog.onclick = (e) => {
      if (e.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
    };
  }
  var cards = all(".cert");
  var viewer = $("#viewer");
  var stage = $(".zoomstage");
  var image = $("#original");
  var zoom = $("#zoom");
  var current = 0;
  function changeZoom(value) {
    stage.classList.toggle("big", value);
    zoom.setAttribute("aria-pressed", String(value));
    zoom.setAttribute("aria-label", value ? "\u7F29\u5C0F\u8BC1\u4E66" : "\u653E\u5927\u8BC1\u4E66");
    stage.scrollLeft = value ? (stage.scrollWidth - stage.clientWidth) / 2 : 0;
    stage.scrollTop = value ? (stage.scrollHeight - stage.clientHeight) / 2 : 0;
  }
  function showImage(i) {
    current = (i + cards.length) % cards.length;
    const card = cards[current];
    image.src = card.dataset.src;
    image.alt = card.querySelector("img").alt;
    $("#viewTitle").textContent = card.querySelector("strong").textContent;
    $("#issuer").textContent = card.querySelector(".agency").textContent + " \xB7 " + card.querySelector("time").textContent;
    $("#num").textContent = current + 1 + " / " + cards.length;
    if (!viewer.open) viewer.showModal();
    changeZoom(false);
  }
  all("[data-open]").forEach((el) => el.onclick = () => showImage(cards.findIndex((c) => c.dataset.open === el.dataset.open)));
  $("#prev").onclick = () => showImage(current - 1);
  $("#next").onclick = () => showImage(current + 1);
  zoom.onclick = image.onclick = () => changeZoom(!stage.classList.contains("big"));
  viewer.onkeydown = (e) => {
    if (stage.classList.contains("big")) return;
    if (e.key === "ArrowLeft") showImage(current - 1);
    if (e.key === "ArrowRight") showImage(current + 1);
  };
  var x0;
  var y0;
  stage.addEventListener("touchstart", (e) => {
    x0 = e.touches[0].clientX;
    y0 = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", (e) => {
    if (stage.classList.contains("big")) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 50 && Math.abs(dy) < Math.abs(dx) / 2) showImage(current + (dx > 0 ? -1 : 1));
  }, { passive: true });
  $("#creditsBtn").onclick = () => $("#credits").showModal();
  $("#download").onclick = () => $("#pdf").click();
  var msg;
  for (const el of all("[data-copy]")) el.onclick = async () => {
    const value = el.dataset.copy, toast = $("#toast");
    let ok = false;
    try {
      await navigator.clipboard.writeText(value);
      ok = true;
    } catch {
      const ta = document.createElement("textarea");
      ta.value = value;
      ta.style = "position:fixed;top:0;opacity:0";
      document.body.append(ta);
      ta.select();
      try {
        ok = document.execCommand("copy");
      } catch {
      }
      ta.remove();
      el.focus({ preventScroll: true });
    }
    toast.textContent = ok ? el.dataset.kind + "\u5DF2\u590D\u5236" : value;
    toast.classList.add("show");
    clearTimeout(msg);
    msg = setTimeout(() => toast.classList.remove("show"), 2500);
  };
  var find = $("#find");
  var input = $("#find input");
  var result = $(".results");
  var items = all("[data-search]").map((el) => {
    const label = el.querySelector("h3,strong").textContent;
    return { el, label, tag: el.dataset.search, body: (el.textContent + (el.matches(".cert") ? "\u8BC1\u4E66 " + (el.dataset.open === "advanced" || el.dataset.open === "junior" ? "AI " : "") : "")).toLowerCase() };
  });
  var shortcuts = nav.map((a) => ({ el: $(a.hash), tag: "\u524D\u5F80", label: a.textContent, body: a.textContent }));
  var choice = 0;
  function select(i, scroll) {
    const buttons = Array.from(result.children);
    if (!buttons.length) return;
    choice = (i + buttons.length) % buttons.length;
    buttons.forEach((b, k) => b.classList.toggle("selected", k === choice));
    if (scroll) buttons[choice].scrollIntoView({ block: "nearest", behavior: "instant" });
  }
  function search() {
    const q = input.value.trim().toLowerCase();
    const matches = q ? [...shortcuts, ...items].filter((it) => q.split(/\s+/).every((w) => (it.tag + " " + it.body).includes(w))) : [...shortcuts, ...items.slice(0, 3)];
    result.replaceChildren();
    matches.forEach((it, i) => {
      const b = document.createElement("button"), tag = document.createElement("span");
      tag.textContent = it.tag;
      b.append(tag, document.createTextNode(it.label));
      b.onclick = () => {
        find.close();
        go(it.el);
      };
      b.onpointermove = () => select(i, false);
      result.append(b);
    });
    if (!matches.length) {
      const p = document.createElement("p");
      p.textContent = "\u6CA1\u6709\u627E\u5230\u5339\u914D\u5185\u5BB9";
      result.append(p);
    }
    result.scrollTop = 0;
    if (matches.length) select(0, false);
  }
  input.oninput = search;
  function openSearch() {
    setMenu(false);
    input.value = "";
    search();
    find.showModal();
    input.focus();
  }
  $(".finder").onclick = openSearch;
  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (find.open) find.close();
      else if (!$("dialog[open]")) openSearch();
    } else if (e.key === "Escape" && header.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  input.onkeydown = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      select(choice + (e.key === "ArrowDown" ? 1 : -1), true);
    }
    if (e.key === "Enter") {
      e.preventDefault();
      result.querySelector(".selected")?.click();
    }
  };
  initArt();
})();
