const contentUrl = "./data/site-content.json";
const resultsUrl = "./data/main-results.json";

const formatValue = (value) => {
  if (value === null || value === undefined) {
    return "--";
  }

  return value.toFixed(2);
};

const cellColor = (value) => {
  if (value === null || value === undefined) {
    return "#fffdf8";
  }

  const hue = 38 + value * 88;
  const saturation = 56 + value * 10;
  const lightness = 98 - value * 17;
  return `hsl(${hue} ${saturation}% ${lightness}%)`;
};

const createLink = (href, label, variant) => {
  const link = document.createElement("a");
  link.href = href;
  link.target = "_blank";
  link.rel = "noreferrer";
  link.className = `cta ${variant}`;
  link.textContent = label;
  return link;
};

const renderContent = (content) => {
  document.title = content.title;
  document.getElementById("site-title").textContent = content.title;
  document.getElementById("site-tagline").textContent = content.tagline;

  const summary = document.getElementById("summary");
  content.summary.forEach((paragraph) => {
    const p = document.createElement("p");
    p.textContent = paragraph;
    summary.appendChild(p);
  });

  const links = document.getElementById("hero-links");
  if (content.paperUrl) {
    links.appendChild(createLink(content.paperUrl, "Read Paper", "cta-primary"));
  }
  if (content.codeUrl) {
    const variant = content.paperUrl ? "cta-secondary" : "cta-primary";
    links.appendChild(createLink(content.codeUrl, "Code / Data", variant));
  }

  document.getElementById("authors").textContent = content.authors.join(", ");
  document.getElementById("footer-description").textContent = content.footerDescription;
};

const renderResults = (rows) => {
  const tbody = document.getElementById("results-body");
  const metrics = ["flowFree", "bridges", "loopy", "galaxies", "undead", "pattern", "avg"];
  const difficultyNotes = {
    Easy: "Routine for humans, sparse for most models",
    Medium: "The frontier gap stays open",
    Hard: "Still largely unsolved"
  };
  let currentDifficulty = "";

  rows.forEach((row) => {
    if (row.difficulty !== currentDifficulty) {
      currentDifficulty = row.difficulty;
      const difficultyKey = currentDifficulty.toLowerCase();
      const group = document.createElement("tr");
      group.className = "difficulty-row";
      group.dataset.difficulty = difficultyKey;

      const header = document.createElement("th");
      header.colSpan = 8;
      header.scope = "colgroup";
      header.innerHTML = `
        <span class="difficulty-pill">${currentDifficulty}</span>
        <span class="difficulty-note">${difficultyNotes[currentDifficulty]}</span>
      `;

      group.appendChild(header);
      tbody.appendChild(group);
    }

    const tr = document.createElement("tr");

    const modelCell = document.createElement("td");
    modelCell.className = "model-cell";
    modelCell.textContent = row.model;
    tr.appendChild(modelCell);

    metrics.forEach((metric) => {
      const td = document.createElement("td");
      const value = row[metric];
      td.className = "metric-cell";
      td.textContent = formatValue(value);
      td.style.setProperty("--cell-bg", cellColor(value));

      if (value === null || value === undefined) {
        td.classList.add("missing");
      }

      tr.appendChild(td);
    });

    tbody.appendChild(tr);
  });
};

Promise.all([fetch(contentUrl), fetch(resultsUrl)])
  .then(async ([contentResponse, resultsResponse]) => {
    if (!contentResponse.ok || !resultsResponse.ok) {
      throw new Error("Unable to load site data.");
    }

    const content = await contentResponse.json();
    const results = await resultsResponse.json();

    renderContent(content);
    renderResults(results.rows);
  })
  .catch((error) => {
    console.error(error);
    document.getElementById("summary").innerHTML =
      "<p>Site content failed to load. Preview with <code>python3 -m http.server 8000</code> from this folder.</p>";
  });
