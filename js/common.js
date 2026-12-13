(function () {
  "use strict";

  // サイト基本設定
  const SITE_CONFIG = {
    siteName: "AI時代の四季報・企業分析ラボ",
    authorName: "Moji-Moji",
    bookTitle: "AIのためのブレない投資仕様書",
    noteUrl: "https://note.com/moji_moji_lab",
    amazonUrl: "https://www.amazon.co.jp/dp/B0HRNQWZV7", // Amazon KDP販売ページURL
    copyrightYear: "2026"
  };

  /**
   * 現在のHTML階層に応じてルートへの相対パス（"./" または "../"）を自動判定
   * 例：index.html -> "./" , tools/tool-01.html -> "../"
   */
  function getBasePath() {
    const scripts = document.getElementsByTagName("script");
    for (let i = 0; i < scripts.length; i++) {
      const src = scripts[i].getAttribute("src") || "";
      if (src.indexOf("js/common.js") !== -1) {
        return src.replace("js/common.js", "") || "./";
      }
    }
    return "./";
  }

  const basePath = getBasePath();

  /**
   * 1. 共通ヘッダーの描画
   */
  function renderHeader() {
    const headerTarget = document.getElementById("common-header");
    if (!headerTarget) return;

    headerTarget.innerHTML = `
      <header class="site-header">
        <div class="container site-header-inner">
          <a href="${basePath}index.html" class="site-logo">${SITE_CONFIG.siteName}</a>
          <nav class="site-nav" aria-label="メインナビゲーション">
            <a href="${basePath}index.html#tools">分析ツール</a>
            <a href="${SITE_CONFIG.noteUrl}" target="_blank" rel="noopener noreferrer">note連載</a>
            <a href="${basePath}book.html" class="nav-book-btn">書籍紹介</a>
          </nav>
        </div>
      </header>
    `;
  }

  /**
   * 2. 共通書籍CTAバナーの描画
   */
  function renderBookCta() {
    const ctaTarget = document.getElementById("common-book-cta");
    if (!ctaTarget) return;

    ctaTarget.innerHTML = `
      <aside class="common-cta-banner" aria-label="書籍のご案内">
        <div>
          <span class="section-label">BOOK GUIDE</span>
          <h3 style="margin: 0 0 6px; font-size: 1.1rem; color: var(--color-primary);">
            『${SITE_CONFIG.bookTitle}』
          </h3>
          <p style="margin: 0; font-size: 0.9rem; color: var(--color-text-muted);">
            ツールで算出した指標をどう組み合わせて判断するか？自分なりの投資基準を作る手順を解説しています。
          </p>
        </div>
        <a href="${basePath}book.html" class="btn btn-accent" style="flex-shrink: 0;">
          書籍の詳細を見る
        </a>
      </aside>
    `;
  }

  /**
   * 3. 共通フッター（免責事項含む）の描画
   */
  function renderFooter() {
    const footerTarget = document.getElementById("common-footer");
    if (!footerTarget) return;

    footerTarget.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-disclaimer">
            ※当サイトおよび公開ツールは企業分析の視点や考え方を解説するものであり、特定の銘柄の売買を推奨・助言するものではありません。投資の最終判断はご自身で行っていただきますようお願いいたします。
          </div>
          <div class="footer-links">
            <a href="${basePath}index.html">トップページ</a>
            <a href="${basePath}index.html#tools">無料投資分析ツール</a>
            <a href="${SITE_CONFIG.noteUrl}" target="_blank" rel="noopener noreferrer">note連載『四季報レベルアップ講座』</a>
            <a href="${basePath}book.html">書籍『${SITE_CONFIG.bookTitle}』</a>
          </div>
          <p class="footer-copy">&copy; ${SITE_CONFIG.copyrightYear} ${SITE_CONFIG.authorName} / ${SITE_CONFIG.siteName}</p>
        </div>
      </footer>
    `;
  }

  // DOM構築完了後に実行
  document.addEventListener("DOMContentLoaded", function () {
    renderHeader();
    renderBookCta();
    renderFooter();
  });
})();