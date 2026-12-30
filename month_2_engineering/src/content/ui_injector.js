/**
 * ui_injector.js
 * Isolated Shadow DOM UI Badge Injector for Social Media Feeds.
 *
 * Utilizes W3C Shadow DOM v1 (`mode: 'open'`) to completely insulate
 * transparency badges from Meta's global stylesheets and CSS resets.
 *
 * Thesis: "AI Transparency in the Wild: Bridging Technical Provenance
 * and Legal Compliance under the EU AI Act on Social Media Platforms"
 */

(function (root, factory) {
  if (typeof define === 'function' && define.amd) {
    define([], factory);
  } else if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.AITransparency = root.AITransparency || {};
    root.AITransparency.UIInjector = factory();
  }
})(typeof globalThis !== 'undefined' ? globalThis : window, function () {
  'use strict';

  const CONTAINER_CLASS = 'ai-transparency-badge-host';

  const BADGE_STATUSES = {
    VERIFIED: {
      key: 'VERIFIED',
      label: '🛡️ AI: Verified Provenance',
      bg: '#057a55',
      border: '#0e9f6e',
      text: '#ffffff',
      glow: 'rgba(5, 122, 85, 0.45)',
      description: 'C2PA cryptographic manifest or statistical watermark verified.'
    },
    PLATFORM_TAG: {
      key: 'PLATFORM_TAG',
      label: '🟡 AI Label · No Proof',
      bg: '#b43403',
      border: '#d97706',
      text: '#ffffff',
      glow: 'rgba(217, 119, 6, 0.45)',
      description: 'Marked as AI by platform, but no cryptographic metadata found.'
    },
    STRIPPED: {
      key: 'STRIPPED',
      label: '⚪ AI: Manifest Stripped',
      bg: '#374151',
      border: '#6b7280',
      text: '#f9fafb',
      glow: 'rgba(107, 114, 128, 0.3)',
      description: 'Image binary contains no surviving C2PA JUMBF metadata (CDN ingestion pipeline destroyed provenance).'
    },
    UNLABELED_AI: {
      key: 'UNLABELED_AI',
      label: '🔴 AI Found · No Label',
      bg: '#c81e1e',
      border: '#e02424',
      text: '#ffffff',
      glow: 'rgba(224, 36, 36, 0.55)',
      description: 'Verified AI signal detected, but no visible disclosure label.'
    },
    SCANNING: {
      key: 'SCANNING',
      label: '🔍 AI: Provenance Auditing...',
      bg: '#1c64f2',
      border: '#3f83f8',
      text: '#ffffff',
      glow: 'rgba(63, 131, 248, 0.45)',
      description: 'Inspecting C2PA JUMBF headers and statistical text entropy.'
    },
    NO_WATERMARK: {
      key: 'NO_WATERMARK',
      label: '⚪ AI: Unverifiable',
      bg: '#1f2937',
      border: '#6b7280',
      text: '#f9fafb',
      glow: 'rgba(107, 114, 128, 0.3)',
      description: 'Audited text/media exceeded statistical thresholds with no synthetic provenance signal detected.'
    },
    INSUFFICIENT: {
      key: 'INSUFFICIENT',
      label: '⚪ AI: Unverifiable',
      bg: '#374151',
      border: '#4b5563',
      text: '#f9fafb',
      glow: 'rgba(75, 85, 99, 0.3)',
      description: 'Content length is below threshold (T < 50 tokens) or entropy too low for reliable detection.'
    }
  };

  class UIInjector {
    /**
     * Mounts (or reuses) the compliance badge element inside the post header anchor (FR-04).
     * Dual-mode architecture:
     * 1. Uses <ai-transparency-badge> Custom Element if supported by the host environment.
     * 2. Seamlessly falls back to an ultra-resilient Shadow DOM host <div> if customElements
     *    is null or disabled (e.g. on Facebook Comet / sandboxed frames).
     *
     * @param {Element} anchorElement - Safe DOM anchor inside post header
     * @returns {HTMLElement|null} Mounted badge host element with .complianceData setter
     */
    static mountComplianceBadge(anchorElement) {
      if (!anchorElement) {
        console.warn('[AI-Transparency-Validator] [Injector] No valid anchor element provided.');
        return null;
      }

      // Check for already mounted badge
      const existingBadge =
        anchorElement.querySelector(`ai-transparency-badge.${CONTAINER_CLASS}`) ||
        anchorElement.querySelector(`div.${CONTAINER_CLASS}`);
      if (existingBadge) {
        return existingBadge;
      }

      const registry =
        (typeof window !== 'undefined' && window.customElements) ||
        (typeof globalThis !== 'undefined' && globalThis.customElements) ||
        (typeof customElements !== 'undefined' && customElements !== null ? customElements : null);

      const hasCustomElements = Boolean(
        registry &&
        typeof registry.get === 'function' &&
        registry.get('ai-transparency-badge')
      );

      if (hasCustomElements) {
        try {
          const badgeEl = document.createElement('ai-transparency-badge');
          badgeEl.className = CONTAINER_CLASS;
          badgeEl.setAttribute('state', 'SCANNING');
          badgeEl.setAttribute('role', 'region');
          badgeEl.setAttribute('aria-label', 'EU AI Act Article 50 Transparency Indicator');
          badgeEl.style.marginLeft = '8px';
          badgeEl.style.display = 'inline-flex';
          badgeEl.style.verticalAlign = 'middle';

          if (anchorElement.classList && anchorElement.classList.contains('user-block')) {
            anchorElement.appendChild(badgeEl);
          } else if (anchorElement.tagName === 'HEADER' || (anchorElement.classList && anchorElement.classList.contains('post-header'))) {
            if (anchorElement.children.length > 1) {
              anchorElement.insertBefore(badgeEl, anchorElement.children[1]);
            } else {
              anchorElement.appendChild(badgeEl);
            }
          } else if (anchorElement.firstChild) {
            anchorElement.insertBefore(badgeEl, anchorElement.firstChild);
          } else {
            anchorElement.appendChild(badgeEl);
          }

          console.log('[AI-Transparency-Validator] [Injector] Mounted <ai-transparency-badge> in anchor:', anchorElement);
          return badgeEl;
        } catch (err) {
          console.warn('[AI-Transparency-Validator] [Injector] <ai-transparency-badge> creation failed, using Shadow DOM fallback:', err);
        }
      }

      // Fallback: direct Shadow DOM injection that works 100% reliably regardless of customElements state
      return this.mountShadowComplianceHost(anchorElement);
    }

    /**
     * Direct Shadow DOM host fallback for environments where customElements is null or disabled.
     */
    static mountShadowComplianceHost(anchorElement) {
      try {
        const host = document.createElement('div');
        host.className = CONTAINER_CLASS;
        host.setAttribute('role', 'region');
        host.setAttribute('aria-label', 'EU AI Act Article 50 Transparency Indicator');
        host.style.all = 'initial';
        host.style.display = 'inline-flex';
        host.style.marginLeft = '8px';
        host.style.margin = '4px 8px';
        host.style.verticalAlign = 'middle';
        host.style.zIndex = '9999';

        const shadowRoot = host.attachShadow({ mode: 'open' });
        const style = document.createElement('style');
        style.textContent = this.getEncapsulatedStyles();
        shadowRoot.appendChild(style);

        const badgeWrapper = document.createElement('div');
        badgeWrapper.className = 'ai-badge-wrapper';
        shadowRoot.appendChild(badgeWrapper);

        this.renderComplianceBadge(badgeWrapper, shadowRoot, null);

        Object.defineProperty(host, 'complianceData', {
          set(compliance) {
            host._complianceData = compliance;
            UIInjector.renderComplianceBadge(badgeWrapper, shadowRoot, compliance);
          },
          get() {
            return host._complianceData;
          }
        });

        if (anchorElement.classList && anchorElement.classList.contains('user-block')) {
          anchorElement.appendChild(host);
        } else if (anchorElement.tagName === 'HEADER' || (anchorElement.classList && anchorElement.classList.contains('post-header'))) {
          if (anchorElement.children.length > 1) {
            anchorElement.insertBefore(host, anchorElement.children[1]);
          } else {
            anchorElement.appendChild(host);
          }
        } else if (anchorElement.firstChild) {
          anchorElement.insertBefore(host, anchorElement.firstChild);
        } else {
          anchorElement.appendChild(host);
        }

        console.log('[AI-Transparency-Validator] [Injector] Mounted Shadow DOM compliance host in anchor:', anchorElement);
        return host;
      } catch (err) {
        console.error('[AI-Transparency-Validator] [Injector] Shadow DOM host fallback failed:', err);
        return null;
      }
    }

    /**
     * Renders reactive compliance pill state & interactive audit drawer inside Shadow Root.
     */
    static renderComplianceBadge(badgeWrapper, shadowRoot, compliance) {
      const stateKey = compliance?.overallState || 'SCANNING';
      const hasValidC2pa = compliance?.signals?.image?.c2paStatus === 'VALID';
      const theme = {
        SCANNING: {
          label: '🔍 AI: Auditing...',
          tooltip: 'Checking post media and text for verifiable AI transparency signals.',
          bg: '#1c64f2',
          border: '#3f83f8',
          text: '#ffffff',
          glow: 'rgba(63, 131, 248, 0.45)'
        },
        VERIFIED: {
          label: '🟢 Verified AI',
          tooltip: hasValidC2pa
            ? 'Verified AI: Valid cryptographic C2PA manifest found alongside a visible disclosure label.'
            : 'Verified AI: Valid cryptographic provenance or AI watermark found with a visible disclosure label.',
          bg: '#057a55',
          border: '#10b981',
          text: '#ffffff',
          glow: 'rgba(16, 185, 129, 0.45)'
        },
        PLATFORM_TAGGED: {
          label: '🟡 AI Label · No Proof',
          tooltip: 'AI Label · No Proof: Marked as AI by platform, but no cryptographic metadata found.',
          ariaLabel: 'AI Label, No Proof: Marked as AI by platform, but no cryptographic metadata found.',
          bg: '#b45309',
          border: '#f59e0b',
          text: '#ffffff',
          glow: 'rgba(245, 158, 11, 0.45)'
        },
        UNDISCLOSED_AI: {
          label: '🔴 AI Found · No Label',
          tooltip: 'AI Found · No Label: Verified AI signal detected, but no visible disclosure label.',
          ariaLabel: 'AI Found, No Label: Verified AI signal detected, but no visible disclosure label.',
          bg: '#b91c1c',
          border: '#ef4444',
          text: '#ffffff',
          glow: 'rgba(239, 68, 68, 0.55)'
        },
        NO_SIGNAL: {
          label: '⚪ Unverifiable',
          tooltip: 'Unverifiable: No metadata or verifiable signal found either way (does not mean human-made).',
          bg: '#374151',
          border: '#6b7280',
          text: '#f9fafb',
          glow: 'rgba(107, 114, 128, 0.30)'
        }
      }[stateKey] || {
        label: '⚪ Unverifiable',
        tooltip: 'Unverifiable: No metadata or verifiable signal found either way (does not mean human-made).',
        bg: '#374151',
        border: '#6b7280',
        text: '#f9fafb',
        glow: 'rgba(107, 114, 128, 0.30)'
      };

      // Remove stale drawer if present
      const oldDrawer = shadowRoot.querySelector('.ai-audit-drawer');
      if (oldDrawer) oldDrawer.remove();

      badgeWrapper.innerHTML = `
        <button class="ai-badge-pill" type="button" title="${this.escapeHtml(theme.tooltip)}" aria-label="${this.escapeHtml(theme.ariaLabel || theme.tooltip)}" aria-haspopup="dialog" style="
          background: ${theme.bg};
          border: 1.5px solid ${theme.border};
          color: ${theme.text};
          box-shadow: 0 0 8px ${theme.glow};
        ">
          <span class="ai-badge-text">${this.escapeHtml(theme.label)}</span>
        </button>
      `;

      const button = badgeWrapper.querySelector('.ai-badge-pill');
      if (button) {
        button.addEventListener('pointerdown', (e) => e.stopPropagation());
        button.addEventListener('mousedown', (e) => e.stopPropagation());
        button.addEventListener('click', (e) => {
          e.stopPropagation();
          e.preventDefault();
          this.toggleComplianceDrawer(shadowRoot, compliance, button);
        });
      }
    }

    /**
     * One-click session audit log exporter for empirical evaluation.
     */
    static exportSessionAuditLog() {
      const win = typeof window !== 'undefined' ? window : (typeof globalThis !== 'undefined' ? globalThis : null);
      if (!win) return;
      const logs = win.__AI_VALIDATOR_AUDIT_LOG__ || [];
      const platform = (logs.length > 0 && logs[0].platform) ? logs[0].platform : 'meta_session';
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
      const filename = `audit_log_${platform}_${timestamp}.json`;

      const jsonStr = JSON.stringify(logs, null, 2);
      if (typeof document !== 'undefined' && document.createElement) {
        const blob = (typeof Blob !== 'undefined') ? new Blob([jsonStr], { type: 'application/json' }) : null;
        const url = blob && typeof URL !== 'undefined' && URL.createObjectURL
          ? URL.createObjectURL(blob)
          : 'data:text/json;charset=utf-8,' + encodeURIComponent(jsonStr);

        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        (document.body || document.documentElement).appendChild(a);
        a.click();
        a.remove();
        if (blob && typeof URL !== 'undefined' && URL.revokeObjectURL) {
          setTimeout(() => URL.revokeObjectURL(url), 1000);
        }
      }
    }

    /**
     * Calculates clamped viewport coordinates (top, left) ensuring the drawer
     * renders cleanly beside/below its trigger button without overflowing the viewport.
     */
    static computePosition(triggerRect, drawerDims = { width: 440, height: 420 }, viewport = null, margin = 8) {
      const vp = viewport || {
        width: typeof window !== 'undefined' && window.innerWidth ? window.innerWidth : 1024,
        height: typeof window !== 'undefined' && window.innerHeight ? window.innerHeight : 768
      };

      const dWidth = Math.min(drawerDims.width || 440, Math.max(200, vp.width - margin * 2));
      const dHeight = drawerDims.height || 420;

      let left = triggerRect.left;
      if (left + dWidth > vp.width - margin) {
        left = vp.width - dWidth - margin;
      }
      if (left < margin) {
        left = margin;
      }

      let top = triggerRect.bottom + 6;
      const overflowsBottom = top + dHeight > vp.height - margin;
      const fitsAbove = triggerRect.top - dHeight - 6 >= margin;

      if (overflowsBottom && fitsAbove) {
        top = triggerRect.top - dHeight - 6;
      } else if (overflowsBottom) {
        top = Math.max(margin, vp.height - dHeight - margin);
      }

      const isOffscreen = triggerRect.bottom < 0 || triggerRect.top > vp.height;

      return {
        top: Math.round(top),
        left: Math.round(left),
        isOffscreen
      };
    }

    /**
     * Inspects event composed path to safely identify if an event originated
     * within target element (even across Shadow DOM boundaries).
     */
    static isEventInside(e, targetElement) {
      if (!e || !targetElement) return false;
      const path = typeof e.composedPath === 'function' ? e.composedPath() : [];
      if (path.length > 0) {
        return path.includes(targetElement);
      }
      if (typeof targetElement.contains === 'function' && e.target) {
        return targetElement.contains(e.target);
      }
      return false;
    }

    /**
     * Toggles the interactive compliance drawer showing technical signals and Article 50 verdicts.
     */
    static toggleComplianceDrawer(shadowRoot, compliance, triggerBtn) {
      let drawer = shadowRoot.querySelector('.ai-audit-drawer');
      if (drawer) {
        const isCurrentlyOpen =
          drawer.classList.contains('active') ||
          (typeof drawer.matches === 'function' && drawer.matches(':popover-open'));
        if (isCurrentlyOpen) {
          if (typeof drawer.hidePopover === 'function') {
            try {
              if (drawer.matches(':popover-open')) {
                drawer.hidePopover();
              }
            } catch (_) {}
          }
          drawer.classList.remove('active');
          if (drawer._cleanup) drawer._cleanup();
          return;
        }
      } else {
        const img = compliance?.signals?.image || {};
        const txt = compliance?.signals?.text || {};
        const articles = compliance?.articles || {};

        const c2paDisplay = img.c2paStatus || 'NONE';
        const tokenDisplay = typeof txt.tokenCount === 'number' ? `${txt.tokenCount} est. tokens` : '0';
        const entropyGateDisplay =
          txt.status === 'LOW_ENTROPY'
            ? `GATED (Low Entropy: H2=${txt.entropy ?? 0})`
            : txt.status === 'INSUFFICIENT_LENGTH'
              ? `GATED (Short: ${txt.tokenCount ?? 0} < 50 tokens)`
              : txt.status === 'NO_TEXT'
                ? 'N/A (No text)'
                : `PASSED (H2=${txt.entropy ?? 0} bits)`;
        const zDisplay =
          typeof txt.zScore === 'number'
            ? `z = ${txt.zScore.toFixed(3)} (p = ${txt.pValue ?? 'n/a'})`
            : 'Not evaluated';

        const art50_2 = articles.article50_2 || { status: 'UNKNOWN', rationale: 'Pending evaluation.' };
        const art50_4 = articles.article50_4 || { status: 'UNKNOWN', rationale: 'Pending evaluation.' };
        const art50_5 = articles.article50_5 || { status: 'COMPLIANT', rationale: 'Active Shadow DOM overlay.' };

        const getPillClass = (status) => {
          if (status === 'COMPLIANT') return 'verdict-compliant';
          if (status === 'NON_COMPLIANT') return 'verdict-noncompliant';
          return 'verdict-unknown';
        };
        const formatVerdictStatus = (status) => {
          if (status === 'COMPLIANT') return 'Compliant';
          if (status === 'NON_COMPLIANT') return 'Non-Compliant';
          if (status === 'UNKNOWN') return 'Unknown';
          return String(status ?? 'Unknown');
        };

        const STATE_DISPLAY = {
          VERIFIED: {
            label: '🟢 Verified AI',
            subtitle: 'Verified AI signal detected alongside a visible disclosure label.'
          },
          PLATFORM_TAGGED: {
            label: '🟡 AI Label · No Proof',
            subtitle: 'Marked as AI by platform, but no cryptographic metadata found.'
          },
          UNDISCLOSED_AI: {
            label: '🔴 AI Found · No Label',
            subtitle: 'Verified AI signal detected, but no visible disclosure label.'
          },
          NO_SIGNAL: {
            label: '⚪ Unverifiable',
            subtitle: 'No metadata or verifiable signal found either way (does not mean human-made).'
          }
        };
        const currentDisplay = STATE_DISPLAY[compliance?.overallState] || STATE_DISPLAY.NO_SIGNAL;
        const explorerArt50Url = 'https://artificialintelligenceact.eu/article/50/';
        const guidelinesOpUrl = 'https://op.europa.eu/en/publication-detail/-/publication/caabe0cd-de39-11f1-ba80-01aa75ed71a1/language-en';
        const aiActOpUrl = 'https://op.europa.eu/en/publication-detail/-/publication/b1730fb2-8f1c-11f1-9262-01aa75ed71a1';

        drawer = document.createElement('div');
        drawer.className = 'ai-audit-drawer';
        drawer.setAttribute('popover', 'auto');
        drawer.innerHTML = `
          <div class="drawer-header">
            <span class="drawer-title">EU AI Act Transparency Check</span>
            <button class="drawer-close" type="button" aria-label="Close panel">&times;</button>
          </div>
          <div class="drawer-body">
            <div class="state-summary-banner">
              <div class="state-summary-label">${this.escapeHtml(currentDisplay.label)}</div>
              <div class="state-summary-subtitle">${this.escapeHtml(currentDisplay.subtitle)}</div>
            </div>
            <div class="drawer-section-title">Legal Compliance Verdicts</div>
            <div class="verdict-block">
              <div class="verdict-header">
                <span class="verdict-title-wrap">
                  <span class="verdict-title">🔐 Art. 50(2) · AI Creator Marking</span>
                  <a class="article-read-link" href="${explorerArt50Url}" target="_blank" rel="noopener noreferrer" title="Readable Article 50 summary (EU AI Act Explorer)">Read ↗</a>
                </span>
                <span class="verdict-badge ${getPillClass(art50_2.status)}">${this.escapeHtml(formatVerdictStatus(art50_2.status))}</span>
              </div>
              <div class="verdict-rationale">${this.escapeHtml(art50_2.rationale)}</div>
            </div>
            <div class="verdict-block">
              <div class="verdict-header">
                <span class="verdict-title-wrap">
                  <span class="verdict-title">🏷️ Art. 50(4) · Publisher Disclosure</span>
                  <a class="article-read-link" href="${explorerArt50Url}" target="_blank" rel="noopener noreferrer" title="Readable Article 50 summary (EU AI Act Explorer)">Read ↗</a>
                </span>
                <span class="verdict-badge ${getPillClass(art50_4.status)}">${this.escapeHtml(formatVerdictStatus(art50_4.status))}</span>
              </div>
              <div class="verdict-rationale">${this.escapeHtml(art50_4.rationale)}</div>
            </div>
            <div class="verdict-block">
              <div class="verdict-header">
                <span class="verdict-title-wrap">
                  <span class="verdict-title">👁️ Art. 50(5) · Clear User Visibility</span>
                  <a class="article-read-link" href="${explorerArt50Url}" target="_blank" rel="noopener noreferrer" title="Readable Article 50 summary (EU AI Act Explorer)">Read ↗</a>
                </span>
                <span class="verdict-badge ${getPillClass(art50_5.status)}">${this.escapeHtml(formatVerdictStatus(art50_5.status))}</span>
              </div>
              <div class="verdict-rationale">${this.escapeHtml(art50_5.rationale)}</div>
            </div>

            <details class="legend-collapsible">
              <summary class="legend-summary">
                <span>All 4 Badge States (Legend)</span>
                <span class="legend-chevron" aria-hidden="true">▶</span>
              </summary>
              <div class="legend-content">
                <div class="legend-row">🟢 <strong>Verified AI</strong> — Verified AI signal &amp; visible disclosure label.</div>
                <div class="legend-row">🟡 <strong>AI Label · No Proof</strong> — Marked as AI by platform, no cryptographic metadata found.</div>
                <div class="legend-row">🔴 <strong>AI Found · No Label</strong> — Verified AI signal detected, no visible disclosure label.</div>
                <div class="legend-row">⚪ <strong>Unverifiable</strong> — No metadata or verifiable signal found (does not mean human-made).</div>
              </div>
            </details>

            <details class="technical-collapsible">
              <summary class="technical-summary">
                <span class="technical-summary-title">⚙️ Technical Diagnostics · For AI Engineers</span>
                <span class="technical-chevron" aria-hidden="true">▶</span>
              </summary>
              <div class="technical-content">
                <div class="audit-row">
                  <span class="row-tag">C2PA Manifest:</span>
                  <span class="row-info">${this.escapeHtml(c2paDisplay)}${img.claimGenerator ? ` (${this.escapeHtml(img.claimGenerator)})` : ''}</span>
                </div>
                <div class="audit-row">
                  <span class="row-tag">Platform Label:</span>
                  <span class="row-info">${compliance?.platformLabelPresent ? 'Detected ("AI info" / "AI content" / "Made with AI")' : 'None detected'}</span>
                </div>
                <div class="audit-row">
                  <span class="row-tag">Token Count:</span>
                  <span class="row-info">${this.escapeHtml(tokenDisplay)}</span>
                </div>
                <div class="audit-row">
                  <span class="row-tag">Entropy Gate:</span>
                  <span class="row-info">${this.escapeHtml(entropyGateDisplay)}</span>
                </div>
                <div class="audit-row">
                  <span class="row-tag">SynthID z-Score:</span>
                  <span class="row-info">${this.escapeHtml(zDisplay)}</span>
                </div>
              </div>
            </details>
          </div>
          <div class="eurlex-links">
            <span>Official Sources:</span>
            <a href="${guidelinesOpUrl}" target="_blank" rel="noopener noreferrer">Art. 50 Guidelines (C/2026/6005)</a>
            <span aria-hidden="true">·</span>
            <a href="${aiActOpUrl}" target="_blank" rel="noopener noreferrer">AI Act (Reg. 2024/1689)</a>
          </div>
          <div class="drawer-footer">
            <span class="drawer-footer-text">THWS Master's Thesis Prototype · Client-Side Provenance Validator</span>
            <button class="export-log-btn" type="button" title="Export session audit logs as JSON for empirical evaluation">
              📥 Export Session JSON
            </button>
          </div>
        `;

        drawer.addEventListener('pointerdown', (e) => e.stopPropagation());
        drawer.addEventListener('mousedown', (e) => e.stopPropagation());
        drawer.addEventListener('click', (e) => e.stopPropagation());

        const exportBtn = drawer.querySelector('.export-log-btn');
        if (exportBtn) {
          exportBtn.onclick = (e) => {
            e.stopPropagation();
            e.preventDefault();
            UIInjector.exportSessionAuditLog();
          };
        }

        // Both accordions (Legend and Technical Diagnostics) use native <details>
        // click / Enter / Space toggling and start collapsed by default (no hover auto-expand).

        const closeBtn = drawer.querySelector('.drawer-close');
        if (closeBtn) {
          closeBtn.onclick = (e) => {
            e.stopPropagation();
            e.preventDefault();
            if (typeof drawer.hidePopover === 'function') {
              try {
                if (drawer.matches(':popover-open')) {
                  drawer.hidePopover();
                }
              } catch (_) {}
            }
            drawer.classList.remove('active');
            if (drawer._cleanup) drawer._cleanup();
          };
        }

        shadowRoot.appendChild(drawer);
      }

      drawer.classList.add('active');

      const updatePosition = () => {
        if (!triggerBtn || typeof triggerBtn.getBoundingClientRect !== 'function') return;
        const rect = triggerBtn.getBoundingClientRect();
        const coords = UIInjector.computePosition(rect, { width: 440, height: 420 });
        if (coords.isOffscreen) {
          if (typeof drawer.hidePopover === 'function') {
            try {
              if (drawer.matches(':popover-open')) {
                drawer.hidePopover();
              }
            } catch (_) {}
          }
          drawer.classList.remove('active');
          if (drawer._cleanup) drawer._cleanup();
          return;
        }

        drawer.style.position = 'fixed';
        drawer.style.top = `${coords.top}px`;
        drawer.style.left = `${coords.left}px`;
        drawer.style.margin = '0';
        drawer.style.inset = 'auto';
      };

      updatePosition();

      if (typeof drawer.showPopover === 'function') {
        try {
          if (typeof drawer.matches !== 'function' || !drawer.matches(':popover-open')) {
            drawer.showPopover();
          }
        } catch (_) {}
      }

      let rafId = null;
      const onScrollOrResize = () => {
        if (rafId) return;
        rafId = typeof requestAnimationFrame === 'function'
          ? requestAnimationFrame(() => {
              rafId = null;
              updatePosition();
            })
          : null;
      };

      if (typeof window !== 'undefined') {
        window.addEventListener('scroll', onScrollOrResize, { passive: true, capture: true });
        window.addEventListener('resize', onScrollOrResize, { passive: true });
      }

      const onDocClick = (e) => {
        const isInside =
          UIInjector.isEventInside(e, drawer) ||
          (triggerBtn && UIInjector.isEventInside(e, triggerBtn));
        if (!isInside) {
          if (typeof drawer.hidePopover === 'function') {
            try {
              if (drawer.matches(':popover-open')) {
                drawer.hidePopover();
              }
            } catch (_) {}
          }
          drawer.classList.remove('active');
          if (drawer._cleanup) drawer._cleanup();
        }
      };

      if (typeof document !== 'undefined') {
        document.addEventListener('pointerdown', onDocClick, true);
      }

      drawer._cleanup = () => {
        if (typeof window !== 'undefined') {
          window.removeEventListener('scroll', onScrollOrResize, { capture: true });
          window.removeEventListener('resize', onScrollOrResize);
        }
        if (typeof document !== 'undefined') {
          document.removeEventListener('pointerdown', onDocClick, true);
        }
        drawer._cleanup = null;
      };

      if (typeof drawer.addEventListener === 'function') {
        drawer.addEventListener('toggle', (e) => {
          if (e.newState === 'closed') {
            drawer.classList.remove('active');
            if (drawer._cleanup) drawer._cleanup();
          }
        }, { once: true });
      }
    }

    /**
     * Primary injection function (legacy fallback).
     * Attaches an isolated Shadow Root to the anchor element and renders a high-visibility badge.
     * @param {Element} anchorElement - DOM node inside post header
     * @param {string|Object} status - Status key or configuration object
     * @returns {ShadowRoot|null} Injected shadow root
     */
    static injectBadge(anchorElement, status = 'SCANNING') {
      if (!anchorElement) {
        console.warn('[AI-Transparency-Validator] [Injector] No valid anchor element provided.');
        return null;
      }

      // Check if host already exists on this anchor
      let host = anchorElement.querySelector(`.${CONTAINER_CLASS}`);
      if (host && host.shadowRoot) {
        this.updateBadge(host.shadowRoot, status);
        return host.shadowRoot;
      }

      try {
        // Create host container in light DOM
        host = document.createElement('div');
        host.className = CONTAINER_CLASS;
        host.setAttribute('role', 'region');
        host.setAttribute('aria-label', 'EU AI Act Article 50 Transparency Indicator');

        // Style the host container itself to avoid breaking parent layout
        host.style.all = 'initial';
        host.style.display = 'inline-flex';
        host.style.marginLeft = '8px';
        host.style.margin = '4px 8px';
        host.style.verticalAlign = 'middle';
        host.style.zIndex = '9999';

        // Attach open Shadow Root
        const shadowRoot = host.attachShadow({ mode: 'open' });

        // Add isolated stylesheet
        const style = document.createElement('style');
        style.textContent = this.getEncapsulatedStyles();
        shadowRoot.appendChild(style);

        // Build badge pill element
        const badgeWrapper = document.createElement('div');
        badgeWrapper.className = 'ai-badge-wrapper';
        shadowRoot.appendChild(badgeWrapper);

        // Initial render
        this.renderBadgeContent(badgeWrapper, shadowRoot, status);

        // Insert host safely into anchor
        if (anchorElement.classList && anchorElement.classList.contains('user-block')) {
          anchorElement.appendChild(host);
        } else if (anchorElement.tagName === 'HEADER' || (anchorElement.classList && anchorElement.classList.contains('post-header'))) {
          if (anchorElement.children.length > 1) {
            anchorElement.insertBefore(host, anchorElement.children[1]);
          } else {
            anchorElement.appendChild(host);
          }
        } else if (anchorElement.firstChild) {
          anchorElement.insertBefore(host, anchorElement.firstChild);
        } else {
          anchorElement.appendChild(host);
        }

        console.log('[AI-Transparency-Validator] [Injector] Successfully injected badge into anchor:', anchorElement);
        return shadowRoot;
      } catch (err) {
        console.error('[AI-Transparency-Validator] [Injector] Error injecting Shadow DOM badge:', err);
        return null;
      }
    }

    /**
     * Updates an existing badge in the Shadow DOM.
     * @param {ShadowRoot} shadowRoot
     * @param {string|Object} status
     */
    static updateBadge(shadowRoot, status) {
      if (!shadowRoot) return;
      const badgeWrapper = shadowRoot.querySelector('.ai-badge-wrapper');
      if (badgeWrapper) {
        this.renderBadgeContent(badgeWrapper, shadowRoot, status);
      }
    }

    /**
     * Escapes HTML characters for safe Shadow DOM rendering.
     */
    static escapeHtml(str) {
      return String(str || '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    /**
     * Internal renderer for badge content and event bindings.
     */
    static renderBadgeContent(badgeWrapper, shadowRoot, statusInput) {
      const statusKey = typeof statusInput === 'string' ? statusInput : statusInput.status || 'SCANNING';
      const baseCfg = BADGE_STATUSES[statusKey] || BADGE_STATUSES.SCANNING;
      const customLabel = typeof statusInput === 'object' && statusInput.label ? statusInput.label : baseCfg.label;
      const cfg = {
        ...baseCfg,
        description:
          typeof statusInput === 'object' && statusInput.details ? statusInput.details : baseCfg.description
      };

      // Remove stale drawer if status changed asynchronously
      const existingDrawer = shadowRoot.querySelector('.ai-audit-drawer');
      if (existingDrawer) existingDrawer.remove();

      badgeWrapper.innerHTML = `
        <button class="ai-badge-pill" type="button" aria-haspopup="dialog" style="
          background: ${cfg.bg};
          border: 1.5px solid ${cfg.border};
          color: ${cfg.text};
          box-shadow: 0 0 8px ${cfg.glow};
        ">
          <span class="ai-badge-text">${this.escapeHtml(customLabel)}</span>
        </button>
      `;

      const button = badgeWrapper.querySelector('.ai-badge-pill');
      button.onclick = (e) => {
        e.stopPropagation();
        e.preventDefault();
        this.toggleAuditDrawer(shadowRoot, cfg);
      };
    }

    /**
     * Toggles an interactive audit drawer inside the Shadow DOM.
     */
    static toggleAuditDrawer(shadowRoot, cfg) {
      let drawer = shadowRoot.querySelector('.ai-audit-drawer');
      if (drawer) {
        drawer.classList.toggle('active');
        return;
      }

      drawer = document.createElement('div');
      drawer.className = 'ai-audit-drawer active';
      drawer.innerHTML = `
        <div class="drawer-header">
          <span class="drawer-title">EU AI Act Art. 50 Provenance Audit</span>
          <button class="drawer-close" type="button">&times;</button>
        </div>
        <div class="drawer-body">
          <div class="audit-row">
            <span class="row-tag">Status:</span>
            <span class="row-info" style="color: ${cfg.border}">${this.escapeHtml(cfg.key)}</span>
          </div>
          <div class="audit-row">
            <span class="row-tag">Assessment:</span>
            <span class="row-info">${this.escapeHtml(cfg.description)}</span>
          </div>
          <div class="audit-row">
            <span class="row-tag">Article 50(2):</span>
            <span class="row-info">Machine-Readable Check Completed</span>
          </div>
          <div class="audit-row">
            <span class="row-tag">Article 50(5):</span>
            <span class="row-info">Active (Client-Side Shadow DOM Overlay)</span>
          </div>
        </div>
        <div class="drawer-footer">
          THWS Master's Thesis Prototype · AI Transparency & Provenance Validator
        </div>
      `;

      drawer.querySelector('.drawer-close').onclick = (e) => {
        e.stopPropagation();
        drawer.classList.remove('active');
      };

      shadowRoot.appendChild(drawer);
    }

    /**
     * Complete encapsulated styles.
     * Utilizes `all: initial` to eliminate CSS bleed from Facebook, Instagram, or WhatsApp.
     */
    static getEncapsulatedStyles() {
      return `
        :host {
          all: initial;
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
          font-size: 12px;
          line-height: 1.2;
          display: inline-flex;
          vertical-align: middle;
          margin-left: 8px;
          position: relative;
        }

        .ai-badge-wrapper {
          display: inline-flex;
          align-items: center;
          vertical-align: middle;
        }

        .ai-badge-pill {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 4px 10px;
          border-radius: 9999px;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.3px;
          cursor: pointer;
          outline: none;
          transition: transform 0.15s ease, box-shadow 0.15s ease;
          user-select: none;
        }

        .ai-badge-pill:hover {
          transform: translateY(-1px) scale(1.02);
          filter: brightness(1.1);
        }

        .ai-badge-pill:active {
          transform: translateY(0);
        }

        .ai-badge-text {
          white-space: nowrap;
        }

        /* Audit Drawer Window (Popover API & Top Layer) */
        .ai-audit-drawer {
          position: fixed;
          inset: auto;
          margin: 0;
          width: 440px;
          max-width: min(440px, calc(100vw - 20px));
          max-height: calc(100vh - 20px);
          overflow-y: auto;
          overflow-x: hidden;
          background: #111827;
          border: 1px solid #374151;
          border-radius: 12px;
          box-shadow: 0 20px 45px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255, 255, 255, 0.08);
          z-index: 2147483647;
          padding: 14px;
          color: #f9fafb;
          box-sizing: border-box;
          font-family: system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
        }

        .ai-audit-drawer:not(.active):not(:popover-open) {
          display: none !important;
        }

        .ai-audit-drawer.active,
        .ai-audit-drawer:popover-open {
          display: block !important;
          animation: badgeFadeIn 0.18s cubic-bezier(0.16, 1, 0.3, 1);
        }

        @keyframes badgeFadeIn {
          from { opacity: 0; transform: translateY(-6px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .drawer-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid #374151;
          padding-bottom: 8px;
          margin-bottom: 10px;
        }

        .drawer-title {
          font-weight: 700;
          font-size: 13px;
          color: #f9fafb;
          letter-spacing: 0.2px;
        }

        .drawer-close {
          background: none;
          border: none;
          color: #9ca3af;
          font-size: 18px;
          line-height: 1;
          cursor: pointer;
          padding: 2px 6px;
          border-radius: 4px;
        }

        .drawer-close:hover {
          color: #ffffff;
          background: #374151;
        }

        .drawer-body {
          display: flex;
          flex-direction: column;
          gap: 8px;
          font-size: 11px;
        }

        .drawer-section-title {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.6px;
          color: #9ca3af;
          margin-bottom: 4px;
        }

        .verdict-block {
          background: #1a2234;
          border: 1px solid #2d3748;
          border-radius: 8px;
          padding: 8px 10px;
          margin-bottom: 4px;
        }

        .verdict-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
          margin-bottom: 4px;
        }

        .verdict-title-wrap {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          min-width: 0;
        }

        .verdict-title {
          font-weight: 700;
          font-size: 11.5px;
          color: #f9fafb;
        }

        .article-read-link {
          font-size: 9.5px;
          font-weight: 600;
          color: #60a5fa;
          text-decoration: none;
          white-space: nowrap;
          opacity: 0.88;
        }

        .article-read-link:hover {
          opacity: 1;
          text-decoration: underline;
          color: #93c5fd;
        }

        .verdict-badge {
          font-size: 10px;
          font-weight: 700;
          padding: 2px 7px;
          border-radius: 999px;
          letter-spacing: 0.3px;
        }

        .verdict-compliant {
          background: rgba(5, 122, 85, 0.25);
          color: #34d399;
          border: 1px solid #059669;
        }

        .verdict-noncompliant {
          background: rgba(200, 30, 30, 0.25);
          color: #f87171;
          border: 1px solid #dc2626;
        }

        .verdict-unknown {
          background: rgba(75, 85, 99, 0.3);
          color: #d1d5db;
          border: 1px solid #6b7280;
        }

        .verdict-rationale {
          font-size: 11px;
          color: #cbd5e1;
          line-height: 1.4;
        }

        .technical-collapsible {
          margin-top: 6px;
          border: 1px solid #2d3748;
          border-radius: 8px;
          background: #151d2f;
          overflow: hidden;
          transition: border-color 0.2s ease, background 0.2s ease;
        }

        .technical-collapsible[open] {
          border-color: #4b5563;
          background: #141c2e;
        }

        .technical-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 8px 10px;
          cursor: pointer;
          user-select: none;
          list-style: none;
          font-size: 11px;
          font-weight: 700;
          color: #93c5fd;
          background: rgba(30, 58, 138, 0.2);
          transition: background 0.15s ease;
        }

        .technical-summary::-webkit-details-marker {
          display: none;
        }

        .technical-summary:hover {
          background: rgba(30, 58, 138, 0.35);
          color: #bfdbfe;
        }

        .technical-summary-title {
          display: flex;
          align-items: center;
          gap: 6px;
          letter-spacing: 0.2px;
        }

        .technical-chevron {
          font-size: 10px;
          display: inline-block;
          margin-left: auto;
          transition: transform 0.2s ease;
          color: #9ca3af;
        }

        .technical-collapsible[open] .technical-chevron {
          transform: rotate(90deg);
          color: #60a5fa;
        }

        .state-summary-banner {
          background: #182032;
          border: 1px solid #2d3748;
          border-radius: 8px;
          padding: 8px 10px;
          margin-bottom: 4px;
        }

        .state-summary-label {
          font-size: 12px;
          font-weight: 700;
          color: #f9fafb;
          margin-bottom: 2px;
        }

        .state-summary-subtitle {
          font-size: 10.5px;
          color: #cbd5e1;
          line-height: 1.35;
        }

        .legend-collapsible {
          margin-top: 4px;
          border: 1px solid #263145;
          border-radius: 8px;
          background: #131b2b;
          overflow: hidden;
        }

        .legend-summary {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 10px;
          cursor: pointer;
          user-select: none;
          list-style: none;
          font-size: 10.5px;
          font-weight: 600;
          color: #cbd5e1;
          background: rgba(30, 41, 59, 0.55);
        }

        .legend-summary::-webkit-details-marker {
          display: none;
        }

        .legend-summary:hover {
          background: rgba(51, 65, 85, 0.65);
        }

        .legend-chevron {
          font-size: 9px;
          display: inline-block;
          margin-left: auto;
          transition: transform 0.2s ease;
          color: #9ca3af;
        }

        .legend-collapsible[open] .legend-chevron {
          transform: rotate(90deg);
          color: #cbd5e1;
        }

        .legend-content {
          padding: 7px 10px;
          display: flex;
          flex-direction: column;
          gap: 4px;
          border-top: 1px solid #1f2937;
          background: #0f172a;
          font-size: 10px;
          color: #cbd5e1;
        }

        .legend-row strong {
          color: #f9fafb;
        }

        .eurlex-links {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          flex-wrap: wrap;
          gap: 6px 8px;
          margin-top: 8px;
          padding-top: 6px;
          border-top: 1px solid #1f2937;
          font-size: 9.5px;
          color: #94a3b8;
        }

        .eurlex-links a {
          color: #60a5fa;
          text-decoration: none;
          font-weight: 600;
        }

        .eurlex-links a:hover {
          text-decoration: underline;
          color: #93c5fd;
        }

        .technical-content {
          padding: 8px 10px;
          border-top: 1px solid #1f2937;
          background: #0f172a;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .audit-row {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 8px;
        }

        .row-tag {
          color: #9ca3af;
          font-weight: 500;
          min-width: 100px;
        }

        .row-info {
          font-weight: 600;
          text-align: right;
          color: #f3f4f6;
        }

        .drawer-footer {
          margin-top: 10px;
          padding-top: 6px;
          border-top: 1px solid #1f2937;
          font-size: 9px;
          color: #6b7280;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 8px;
        }

        .drawer-footer-text {
          flex: 1;
          text-align: left;
        }

        .export-log-btn {
          background: #1e293b;
          color: #93c5fd;
          border: 1px solid #3b82f6;
          border-radius: 4px;
          padding: 2px 6px;
          font-size: 9px;
          font-weight: 600;
          cursor: pointer;
          white-space: nowrap;
          transition: background 0.15s ease, color 0.15s ease;
        }

        .export-log-btn:hover {
          background: #2563eb;
          color: #ffffff;
        }
      `;
    }
  }

  UIInjector.BADGE_STATUSES = BADGE_STATUSES;
  return UIInjector;
});
