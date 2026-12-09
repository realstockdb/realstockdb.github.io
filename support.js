(function () {
  if (document.getElementById('rsd-support-root')) return;

  var handle = 'cpadbdb';
  var linkUrl = 'https://' + 't.me/' + handle;

  var css = [
    '#rsd-support-root{position:fixed;right:20px;bottom:20px;z-index:9999;font-family:-apple-system,BlinkMacSystemFont,"Pretendard","Malgun Gothic",sans-serif}',
    '#rsd-support-btn{display:flex;align-items:center;gap:8px;background:#0969da;color:#fff;border:none;border-radius:999px;padding:11px 18px;font-size:14px;font-weight:700;cursor:pointer;box-shadow:0 8px 24px rgba(9,105,218,.28);transition:transform .15s,background .15s}',
    '#rsd-support-btn:hover{background:#0550ae;transform:translateY(-1px)}',
    '#rsd-support-panel{display:none;position:absolute;right:0;bottom:56px;width:300px;background:#fff;border:1px solid #d0d7de;border-radius:12px;box-shadow:0 12px 32px rgba(31,35,40,.16);overflow:hidden;color:#1f2328}',
    '#rsd-support-panel.open{display:block}',
    '.rsd-sp-head{background:#1f2328;color:#fff;padding:13px 16px;display:flex;justify-content:space-between;align-items:center}',
    '.rsd-sp-head strong{font-size:13.5px}',
    '.rsd-sp-close{background:none;border:none;color:#8b949e;font-size:18px;line-height:1;cursor:pointer;padding:0 2px}',
    '.rsd-sp-close:hover{color:#fff}',
    '.rsd-sp-body{padding:15px 16px;font-size:13px;line-height:1.6;color:#24292f}',
    '.rsd-sp-body p{margin:0 0 12px}',
    '.rsd-sp-id{background:#f6f8fa;border:1px solid #d0d7de;border-radius:6px;padding:8px 10px;font-family:Consolas,monospace;font-size:13px;display:flex;justify-content:space-between;align-items:center;margin-bottom:12px}',
    '.rsd-sp-copy{background:#fff;border:1px solid #d0d7de;border-radius:5px;padding:3px 8px;font-size:12px;font-weight:600;color:#24292f;cursor:pointer}',
    '.rsd-sp-copy:hover{background:#f3f4f6}',
    '.rsd-sp-go{display:block;text-align:center;background:#0969da;color:#fff !important;text-decoration:none;padding:10px 12px;border-radius:8px;font-size:13.5px;font-weight:700}',
    '.rsd-sp-go:hover{background:#0550ae}',
    '.rsd-sp-note{margin-top:8px;font-size:11.5px;color:#57606a;text-align:center}'
  ].join('');

  var style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  var root = document.createElement('div');
  root.id = 'rsd-support-root';
  root.innerHTML =
    '<div id="rsd-support-panel" role="dialog" aria-label="기술 연동 문의">' +
      '<div class="rsd-sp-head">' +
        '<strong>RealStockDB Docs · 기술 연동 지원</strong>' +
        '<button type="button" class="rsd-sp-close" aria-label="닫기">&times;</button>' +
      '</div>' +
      '<div class="rsd-sp-body">' +
        '<p>웹훅(Webhook) 스키마 연동, JSON 페이로드 샘플, 테스트 환경 문의는 아래 1:1 기술 채널로 접수해 주세요.</p>' +
        '<div class="rsd-sp-id">' +
          '<span>@' + handle + '</span>' +
          '<button type="button" class="rsd-sp-copy" id="rsd-copy-btn">ID 복사</button>' +
        '</div>' +
        '<a class="rsd-sp-go" href="' + linkUrl + '" target="_blank" rel="noopener noreferrer nofollow">1:1 기술 문의 바로가기 &rarr;</a>' +
        '<div class="rsd-sp-note">운영시간 기준 순차 응답 · 기술 규격 전용 창구</div>' +
      '</div>' +
    '</div>' +
    '<button type="button" id="rsd-support-btn" aria-expanded="false">기술 · 연동 문의</button>';

  document.body.appendChild(root);

  var btn = document.getElementById('rsd-support-btn');
  var panel = document.getElementById('rsd-support-panel');
  var closeBtn = root.querySelector('.rsd-sp-close');
  var copyBtn = document.getElementById('rsd-copy-btn');

  function toggle(force) {
    var next = typeof force === 'boolean' ? force : !panel.classList.contains('open');
    panel.classList.toggle('open', next);
    btn.setAttribute('aria-expanded', String(next));
  }

  btn.addEventListener('click', function () { toggle(); });
  closeBtn.addEventListener('click', function () { toggle(false); });

  copyBtn.addEventListener('click', function () {
    if (navigator.clipboard) {
      navigator.clipboard.writeText('@' + handle).then(function () {
        copyBtn.textContent = '복사됨';
        setTimeout(function () { copyBtn.textContent = 'ID 복사'; }, 1500);
      });
    }
  });
})();
