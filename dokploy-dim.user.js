// ==UserScript==
// @name         Dokploy Dim (ardoise bleutée)
// @namespace    dokploy.dim
// @version      1.0
// @license      MIT
// @homepageURL  https://github.com/captainadhok/dockploy-dark
// @downloadURL  https://raw.githubusercontent.com/captainadhok/dockploy-dark/main/dokploy-dim.user.js
// @updateURL    https://raw.githubusercontent.com/captainadhok/dockploy-dark/main/dokploy-dim.user.js
// @match        https://your-dokploy-instance.com/*
// @run-at       document-start
// @noframes
// @grant        none
// ==/UserScript==

/**
 * Palette "Dim" (GitHub Primer) convertie en oklch, le format utilisé
 * par Dokploy (Tailwind v4). Modifiez librement ces valeurs :
 * tout le reste suit automatiquement.
 *
 * ⚠️ Remplacez le @match ci-dessus par le domaine de votre instance.
 */
const DIM = {
	// Fonds et surfaces
	page: "oklch(0.271 0.0149 256.8)", // #22272e — fond de page
	card: "oklch(0.319 0.0165 255.6)", // #2d333b — cartes, popovers
	inset: "oklch(0.246 0.0153 256.8)", // #1c2128 — surfaces en creux, sidebar
	surface: "oklch(0.384 0.0179 254.7)", // #3d444d — hover, chips, muted

	// Bordures
	border: "oklch(0.413 0.0197 254.1)", // #444c56 — inputs, séparateurs marqués

	// Texte
	fg: "oklch(0.783 0.0235 248.1)", // #adbac7 — texte principal
	fgMuted: "oklch(0.604 0.025 248.2)", // #768390 — texte secondaire
	fgStrong: "oklch(0.88 0.0211 248.1)", // #cdd9e5 — boutons primaires (clair)

	// Accents
	focus: "oklch(0.684 0.152 255.1)", // #539bf5 — focus ring, sélection
	destructive: "oklch(0.704 0.191 22.216)", // rouge Dokploy conservé
	sidebarPrimary: "oklch(0.488 0.243 264.376)", // bleu Dokploy conservé
};

const css = `html.dark {
	--background: ${DIM.page};
	--foreground: ${DIM.fg};

	--card: ${DIM.card};
	--card-foreground: ${DIM.fg};

	--popover: ${DIM.card};
	--popover-foreground: ${DIM.fg};

	--primary: ${DIM.fgStrong};
	--primary-foreground: ${DIM.inset};

	--secondary: ${DIM.surface};
	--secondary-foreground: ${DIM.fg};

	--muted: ${DIM.surface};
	--muted-foreground: ${DIM.fgMuted};

	--accent: ${DIM.surface};
	--accent-foreground: ${DIM.fg};

	--destructive: ${DIM.destructive};

	--border: ${DIM.surface};
	--input: ${DIM.border};
	--ring: ${DIM.focus};

	--sidebar: ${DIM.inset};
	--sidebar-foreground: ${DIM.fg};
	--sidebar-primary: ${DIM.sidebarPrimary};
	--sidebar-primary-foreground: ${DIM.fg};
	--sidebar-accent: ${DIM.surface};
	--sidebar-accent-foreground: ${DIM.fg};
	--sidebar-border: ${DIM.surface};
	--sidebar-ring: ${DIM.focus};
}

html.dark ::selection {
	background-color: color-mix(in srgb, ${DIM.focus} 35%, transparent);
}
`;

const style = document.createElement("style");
style.id = "dokploy-dim-theme";
style.textContent = css;
(document.head || document.documentElement).appendChild(style);
