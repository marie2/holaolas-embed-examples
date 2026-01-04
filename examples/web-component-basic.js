/**
 * Lightweight web component that wraps a ¡HolaOlas! public booking URL in a responsive iframe.
 *
 * Usage:
 * <holaolas-embed
 *   src="https://holaolas.app/en/p/adorablesailing/e/the-adventurers-5-hour-private-sailing-excursion-on-the-lagoon-bacalar"
 *   height="1100">
 * </holaolas-embed>
 */
class HolaOlasEmbed extends HTMLElement {
  static get observedAttributes() {
    return ["src", "height", "title"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
    this.frame = document.createElement("iframe");
    this.frame.setAttribute("loading", "lazy");
    this.frame.style.border = "0";
    this.frame.style.width = "100%";
    this.frame.style.borderRadius = "10px";
    this.frame.style.background = "#ffffff";

    const style = document.createElement("style");
    style.textContent = `
      :host {
        display: block;
        width: 100%;
      }
      iframe {
        box-shadow: 0 12px 30px rgba(15, 23, 42, 0.12);
      }
    `;

    this.shadowRoot.append(style, this.frame);
  }

  connectedCallback() {
    this.updateSrc();
    this.updateHeight();
    this.updateTitle();
  }

  attributeChangedCallback(name) {
    if (name === "src") this.updateSrc();
    if (name === "height") this.updateHeight();
    if (name === "title") this.updateTitle();
  }

  updateSrc() {
    const src = this.getAttribute("src");
    if (src) {
      this.frame.src = src;
    }
  }

  updateHeight() {
    const height = this.getAttribute("height") || "1100";
    this.frame.height = height;
  }

  updateTitle() {
    const title = this.getAttribute("title") || "¡HolaOlas! booking";
    this.frame.title = title;
  }
}

if (!customElements.get("holaolas-embed")) {
  customElements.define("holaolas-embed", HolaOlasEmbed);
}

// Demo snippet (copy into an HTML page):
// <script type="module" src="./web-component-basic.js"></script>
// <holaolas-embed
//   src="https://holaolas.app/en/p/navegua-bacalar/e/1-windsurfing-course-bacalar"
//   height="1100"
//   title="Windsurf lesson booking">
// </holaolas-embed>
