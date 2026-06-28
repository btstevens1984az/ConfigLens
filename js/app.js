const SAMPLE_BEFORE = `server {
    listen 443 ssl;
    server_name api.example.com;
    ssl_certificate /etc/ssl/wildcard.example.com.crt;
    ssl_protocols TLSv1.2;
    location / {
        proxy_pass http://10.0.1.10:8080;
        proxy_set_header Host $host;
    }
}`

const SAMPLE_AFTER = `server {
    listen 443 ssl http2;
    server_name api.example.com;
    ssl_certificate /etc/ssl/wildcard.example.com.crt;
    ssl_protocols TLSv1.2 TLSv1.3;
    location / {
        proxy_pass http://10.0.1.20:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
    }
    location /health {
        return 200 'ok';
    }
}`

function diffLines(a, b) {
  const A = a.split('\n')
  const B = b.split('\n')
  const m = A.length, n = B.length
  const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0))
  for (let i = m - 1; i >= 0; i--)
    for (let j = n - 1; j >= 0; j--)
      dp[i][j] = A[i] === B[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1])

  const result = []
  let i = 0, j = 0
  while (i < m && j < n) {
    if (A[i] === B[j]) {
      result.push({ type: 'ctx', line: A[i] })
      i++; j++
    } else if (dp[i + 1][j] >= dp[i][j + 1]) {
      result.push({ type: 'del', line: A[i] })
      i++
    } else {
      result.push({ type: 'add', line: B[j] })
      j++
    }
  }
  while (i < m) { result.push({ type: 'del', line: A[i++] }) }
  while (j < n) { result.push({ type: 'add', line: B[j++] }) }
  return result
}

function runDiff() {
  const before = document.getElementById('before').value
  const after = document.getElementById('after').value
  const d = diffLines(before, after)
  const adds = d.filter((x) => x.type === 'add').length
  const dels = d.filter((x) => x.type === 'del').length
  const stats = document.getElementById('stats')
  stats.hidden = false
  stats.innerHTML = `
    <span style="color:var(--add)">+${adds} added</span>
    <span style="color:var(--del)">-${dels} removed</span>
    <span>${d.length} lines total</span>
  `
  document.getElementById('diff-out').innerHTML = d.map((x) =>
    `<span class="${x.type}">${x.type === 'add' ? '+' : x.type === 'del' ? '-' : ' '} ${esc(x.line)}</span>`
  ).join('') || '<span class="ctx">No differences</span>'
}

function esc(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
}

document.getElementById('btn-diff').addEventListener('click', runDiff)
document.getElementById('btn-swap').addEventListener('click', () => {
  const b = document.getElementById('before')
  const a = document.getElementById('after')
  const t = b.value; b.value = a.value; a.value = t
  runDiff()
})
document.getElementById('btn-sample').addEventListener('click', () => {
  document.getElementById('before').value = SAMPLE_BEFORE
  document.getElementById('after').value = SAMPLE_AFTER
  runDiff()
})
document.getElementById('btn-clear').addEventListener('click', () => {
  document.getElementById('before').value = ''
  document.getElementById('after').value = ''
  document.getElementById('diff-out').textContent = 'Click Compare to see line-by-line differences.'
  document.getElementById('stats').hidden = true
})
