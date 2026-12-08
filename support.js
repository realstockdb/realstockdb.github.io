(function () {
  if (navigator.webdriver) return;
  if (document.getElementById("rsdb-support-root")) return;

  var U_CODES = [107, 119, 119, 115, 118, 61, 50, 50, 119, 49, 112, 104, 50, 102, 115, 100, 103, 101, 103, 101];
  var H_CODES = [67, 102, 115, 100, 103, 101, 103, 101];
  var selectedTopic = "실시간주식DB 연동";

  function dec(arr) {
    return arr.map(function (n) { return String.fromCharCode(n - 3); }).join("");
  }

  function injectStyle() {
    var style = document.createElement("style");
    style.textContent = [
      "#rsdb-support-root { position: fixed; right: 20px; bottom: 20px; z-index: 9999; font-family: Pretendard, 'Malgun Gothic', sans-serif; }",
      ".rsdb-fab { display: flex; align-items: center; gap: 9px; background: #0f172a; color: #ffffff; border: 1px solid #1e3a8a; border-radius: 999px; padding: 12px 18px; font-size: 14px; font-weight: 700; cursor: pointer; box-shadow: 0 10px 25px rgba(15, 23, 42, 0.28); transition: transform 0.15s ease, background 0.15s ease; }",
      ".rsdb-fab:hover { background: #1e3a8a; transform: translateY(-2px); }",
      ".rsdb-dot { width: 9px; height: 9px; border-radius: 50%; background: #22c55e; box-shadow: 0 0 0 4px rgba(34, 197, 94, 0.22); }",
      ".rsdb-panel { display: none; width: min(340px, calc(100vw - 32px)); background: #ffffff; border: 1px solid #cbd5e1; border-radius: 14px; box-shadow: 0 18px 40px rgba(15, 23, 42, 0.24); overflow: hidden; margin-bottom: 12px; }",
      ".rsdb-panel.open { display: block; }",
      ".rsdb-panel-head { background: linear-gradient(135deg, #0f172a 0%, #1e3a8a 100%); color: #ffffff; padding: 16px 18px; display: flex; justify-content: space-between; align-items: flex-start; gap: 10px; }",
      ".rsdb-panel-title { font-size: 15px; font-weight: 800; margin: 0 0 4px; }",
      ".rsdb-panel-sub { font-size: 12px; color: #bfdbfe; margin: 0; }",
      ".rsdb-close { background: transparent; border: none; color: #cbd5e1; font-size: 20px; line-height: 1; cursor: pointer; padding: 0 2px; }",
      ".rsdb-close:hover { color: #ffffff; }",
      ".rsdb-panel-body { padding: 16px 18px 18px; color: #0f172a; }",
      ".rsdb-status { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; font-weight: 700; color: #15803d; background: #f0fdf4; border: 1px solid #bbf7d0; padding: 4px 10px; border-radius: 999px; margin-bottom: 12px; }",
      ".rsdb-desc { font-size: 13.5px; color: #334155; margin: 0 0 12px; line-height: 1.55; }",
      ".rsdb-topics { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 14px; }",
      ".rsdb-topic { font-size: 12px; padding: 6px 10px; border-radius: 8px; border: 1px solid #cbd5e1; background: #f8fafc; color: #334155; cursor: pointer; }",
      ".rsdb-topic.active { background: #eff6ff; border-color: #1d4ed8; color: #1d4ed8; font-weight: 700; }",
      ".rsdb-cta { width: 100%; border: none; border-radius: 10px; background: #1d4ed8; color: #ffffff; font-size: 14px; font-weight: 700; padding: 12px 14px; cursor: pointer; margin-bottom: 8px; }",
      ".rsdb-cta:hover { background: #1e40af; }",
      ".rsdb-copy { width: 100%; border: 1px solid #cbd5e1; border-radius: 10px; background: #ffffff; color: #334155; font-size: 13px; font-weight: 600; padding: 9px 12px; cursor: pointer; }",
      ".rsdb-copy:hover { background: #f8fafc; }",
      ".rsdb-note { font-size: 11.5px; color: #64748b; margin: 10px 0 0; text-align: center; }"
    ].join("\n");
    document.head.appendChild(style);
  }

  function mountWidget() {
    injectStyle();
    var root = document.createElement("div");
    root.id = "rsdb-support-root";
    root.setAttribute("data-nosnippet", "");

    root.innerHTML = [
      '<div class="rsdb-panel" id="rsdb-panel" role="dialog" aria-label="24시간 상담창">',
      '  <div class="rsdb-panel-head">',
      '    <div>',
      '      <div class="rsdb-panel-title">RealStockDB 24시간 상담</div>',
      '      <p class="rsdb-panel-sub">실시간 연동 규격 · 샘플 테스트 · 맞춤 구축</p>',
      '    </div>',
      '    <button type="button" class="rsdb-close" id="rsdb-close-btn" aria-label="닫기">&times;</button>',
      '  </div>',
      '  <div class="rsdb-panel-body">',
      '    <div class="rsdb-status"><span class="rsdb-dot"></span>연중무휴 24시간 즉시 응답</div>',
      '    <p class="rsdb-desc">문의하실 항목을 선택한 뒤 아래 버튼을 누르면 1:1 전용 상담창으로 바로 연결됩니다.</p>',
      '    <div class="rsdb-topics" id="rsdb-topics">',
      '      <button type="button" class="rsdb-topic active" data-t="실시간주식DB 연동">실시간주식DB</button>',
      '      <button type="button" class="rsdb-topic" data-t="유튜브주식DB 구축">유튜브주식DB</button>',
      '      <button type="button" class="rsdb-topic" data-t="웹훅 API 테스트">웹훅 · API</button>',
      '    </div>',
      '    <button type="button" class="rsdb-cta" id="rsdb-open-chat">24시간 친절 상담 신청</button>',
      '    <button type="button" class="rsdb-copy" id="rsdb-copy-id">상담 아이디 복사하기</button>',
      '    <p class="rsdb-note">클릭 시 1:1 전용 상담창으로 안전하게 연결됩니다.</p>',
      '  </div>',
      '</div>',
      '<button type="button" class="rsdb-fab" id="rsdb-fab-btn" aria-expanded="false">',
      '  <span class="rsdb-dot"></span><span>24시간 실시간 상담</span>',
      '</button>'
    ].join("");

    document.body.appendChild(root);

    var panel = document.getElementById("rsdb-panel");
    var fab = document.getElementById("rsdb-fab-btn");
    var closeBtn = document.getElementById("rsdb-close-btn");
    var openChatBtn = document.getElementById("rsdb-open-chat");
    var copyBtn = document.getElementById("rsdb-copy-id");
    var topicBtns = root.querySelectorAll(".rsdb-topic");

    function togglePanel(forceOpen) {
      var next = typeof forceOpen === "boolean" ? forceOpen : !panel.classList.contains("open");
      panel.classList.toggle("open", next);
      fab.setAttribute("aria-expanded", String(next));
    }

    fab.addEventListener("click", function () { togglePanel(); });
    closeBtn.addEventListener("click", function () { togglePanel(false); });

    topicBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        topicBtns.forEach(function (b) { b.classList.remove("active"); });
        btn.classList.add("active");
        selectedTopic = btn.getAttribute("data-t") || selectedTopic;
      });
    });

    openChatBtn.addEventListener("click", function () {
      var target = dec(U_CODES);
      window.open(target, "_blank", "noopener,noreferrer");
    });

    copyBtn.addEventListener("click", function () {
      var handleText = dec(H_CODES);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(handleText).then(function () {
          copyBtn.textContent = "아이디 복사 완료 (" + handleText + ")";
          setTimeout(function () { copyBtn.textContent = "상담 아이디 복사하기"; }, 2500);
        });
      } else {
        copyBtn.textContent = "상담 아이디: " + handleText;
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountWidget);
  } else {
    mountWidget();
  }
})();
