#!/bin/bash
# ============================================================
#  MINIMAL Fashion Store — Auto Deploy with Cloudflare Tunnel
#  Usage: bash test-deploy.sh
# ============================================================

WORKSPACE="/Users/phammtuan/.openclaw/workspace/fashion-store"
LOG_DIR="$WORKSPACE/tunnel/logs"
mkdir -p "$LOG_DIR"

# Colors
RED='\033[0;31m'; GREEN='\033[0;32m'; YELLOW='\033[1;33m'
CYAN='\033[0;36m'; BOLD='\033[1m'; NC='\033[0m'

log()  { echo -e "${CYAN}[$(date '+%H:%M:%S')]${NC} $1"; }
ok()   { echo -e "${GREEN}✓${NC} $1"; }
warn() { echo -e "${YELLOW}⚠${NC}  $1"; }
err()  { echo -e "${RED}✗${NC}  $1"; }

# ── Cleanup on exit ─────────────────────────────────────────
cleanup() {
  echo ""
  log "Dừng tất cả processes..."
  [ -n "$BACKEND_PID"  ] && kill $BACKEND_PID  2>/dev/null
  [ -n "$CLIENT_PID"   ] && kill $CLIENT_PID   2>/dev/null
  [ -n "$ADMIN_PID"    ] && kill $ADMIN_PID    2>/dev/null
  [ -n "$CF_BACK_PID"  ] && kill $CF_BACK_PID  2>/dev/null
  [ -n "$CF_CLIENT_PID"] && kill $CF_CLIENT_PID 2>/dev/null
  [ -n "$CF_ADMIN_PID" ] && kill $CF_ADMIN_PID  2>/dev/null
  ok "Đã dừng xong."
  exit 0
}
trap cleanup INT TERM

# ── Wait for port to be listening ───────────────────────────
wait_for_port() {
  local port=$1 label=$2 max=60
  log "Chờ $label (port $port)..."
  for i in $(seq 1 $max); do
    nc -z 127.0.0.1 $port 2>/dev/null && ok "$label sẵn sàng (port $port)" && return 0
    sleep 1
  done
  err "$label không start được sau ${max}s"
  return 1
}

# ── Wait for trycloudflare URL in log ───────────────────────
wait_for_tunnel_url() {
  local logfile=$1 label=$2
  for i in $(seq 1 30); do
    URL=$(grep -oE 'https://[a-zA-Z0-9-]+\.trycloudflare\.com' "$logfile" 2>/dev/null | head -1)
    [ -n "$URL" ] && echo "$URL" && return 0
    sleep 2
  done
  err "Không lấy được URL tunnel $label"
  return 1
}

# ════════════════════════════════════════════════════════════
echo ""
echo -e "${BOLD}╔══════════════════════════════════════════════╗${NC}"
echo -e "${BOLD}║   MINIMAL — Auto Deploy (Cloudflare Tunnel)  ║${NC}"
echo -e "${BOLD}╚══════════════════════════════════════════════╝${NC}"
echo ""

# ── BƯỚC 1: Kill processes cũ trên các port ─────────────────
log "Dọn dẹp ports cũ (3000, 3001, 8080)..."
for port in 3000 3001 8080; do
  pid=$(lsof -ti tcp:$port 2>/dev/null)
  if [ -n "$pid" ]; then
    kill $pid 2>/dev/null
    warn "Đã kill process cũ trên port $port (PID $pid)"
    sleep 1
  fi
done
ok "Ports sạch"

# ── BƯỚC 2: Start Backend ────────────────────────────────────
echo ""
log "▶ [1/3] Khởi động Backend (port 8080)..."
cd "$WORKSPACE/backend"
npm run dev > "$LOG_DIR/backend-server.log" 2>&1 &
BACKEND_PID=$!

wait_for_port 8080 "Backend" || { err "Backend fail. Xem: $LOG_DIR/backend-server.log"; cleanup; }

# ── BƯỚC 3: Tunnel Backend → lấy URL ────────────────────────
echo ""
log "▶ [2/3] Tạo tunnel cho Backend..."
cloudflared --config /dev/null tunnel --url http://localhost:8080 \
  > "$LOG_DIR/cf-backend.log" 2>&1 &
CF_BACK_PID=$!

BACKEND_URL=$(wait_for_tunnel_url "$LOG_DIR/cf-backend.log" "backend")
[ -z "$BACKEND_URL" ] && cleanup

ok "Backend tunnel: ${BOLD}$BACKEND_URL${NC}"

# ── BƯỚC 4: Ghi env + Start Client & Admin ──────────────────
echo ""
log "▶ [3/3] Cập nhật API URL và khởi động Frontend..."

printf "NEXT_PUBLIC_API_URL=%s/api\n" "$BACKEND_URL" | \
  tee "$WORKSPACE/client/.env.local" "$WORKSPACE/admin/.env.local" > /dev/null
ok "Đã ghi NEXT_PUBLIC_API_URL=$BACKEND_URL/api"

# Start Client
cd "$WORKSPACE/client"
npm run dev > "$LOG_DIR/client-server.log" 2>&1 &
CLIENT_PID=$!

# Start Admin
cd "$WORKSPACE/admin"
npm run dev > "$LOG_DIR/admin-server.log" 2>&1 &
ADMIN_PID=$!

wait_for_port 3000 "Client" || { err "Client fail. Xem: $LOG_DIR/client-server.log"; cleanup; }
wait_for_port 3001 "Admin"  || { err "Admin fail. Xem: $LOG_DIR/admin-server.log"; cleanup; }

# ── BƯỚC 5: Tunnel Client & Admin ───────────────────────────
echo ""
log "Tạo tunnels cho Client và Admin..."

cloudflared --config /dev/null tunnel --url http://localhost:3000 \
  > "$LOG_DIR/cf-client.log" 2>&1 &
CF_CLIENT_PID=$!

cloudflared --config /dev/null tunnel --url http://localhost:3001 \
  > "$LOG_DIR/cf-admin.log" 2>&1 &
CF_ADMIN_PID=$!

CLIENT_URL=$(wait_for_tunnel_url "$LOG_DIR/cf-client.log" "client")
ADMIN_URL=$(wait_for_tunnel_url "$LOG_DIR/cf-admin.log"  "admin")

# ── BƯỚC 6: Kết quả ─────────────────────────────────────────
echo ""
echo -e "${BOLD}╔══════════════════════════════════════════════╗${NC}"
echo -e "${BOLD}║         🚀 DEPLOY THÀNH CÔNG!                ║${NC}"
echo -e "${BOLD}╠══════════════════════════════════════════════╣${NC}"
[ -n "$CLIENT_URL" ] && \
  echo -e "${BOLD}║${NC}  🛍️  ${GREEN}Client${NC}  $CLIENT_URL" || \
  echo -e "${BOLD}║${NC}  🛍️  Client  ${RED}❌ lỗi${NC}"
[ -n "$ADMIN_URL" ] && \
  echo -e "${BOLD}║${NC}  🔧 ${GREEN}Admin${NC}   $ADMIN_URL" || \
  echo -e "${BOLD}║${NC}  🔧 Admin   ${RED}❌ lỗi${NC}"
echo -e "${BOLD}║${NC}  🔌 ${GREEN}Backend${NC} $BACKEND_URL"
echo -e "${BOLD}╚══════════════════════════════════════════════╝${NC}"
echo ""
echo -e "  ${YELLOW}Nhấn Ctrl+C để dừng tất cả${NC}"
echo ""

# Lưu URLs
cat > "$WORKSPACE/tunnel/active-urls.txt" << EOF
Client:   ${CLIENT_URL:-error}
Admin:    ${ADMIN_URL:-error}
Backend:  $BACKEND_URL
Time:     $(date '+%Y-%m-%d %H:%M:%S')
EOF

# ── Giữ script chạy ─────────────────────────────────────────
wait
