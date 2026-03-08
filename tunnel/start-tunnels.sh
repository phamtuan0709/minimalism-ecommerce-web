#!/bin/bash
# MINIMAL Fashion Store — Cloudflare Quick Tunnels
# Chạy TRƯỚC khi chạy script này:
#   Terminal 1: cd backend && npm run dev
#   Terminal 2: cd client && npm run dev
#   Terminal 3: cd admin && npm run dev

WORKSPACE="/Users/phammtuan/.openclaw/workspace/fashion-store"
mkdir -p "$WORKSPACE/tunnel/logs"

echo ""
echo "╔══════════════════════════════════════════╗"
echo "║  MINIMAL — Cloudflare Tunnel Setup       ║"
echo "╚══════════════════════════════════════════╝"
echo ""

# ─── Bước 1: Start backend tunnel ───────────────
echo "▶ [1/3] Khởi động backend tunnel (port 8080)..."
cloudflared tunnel --url http://localhost:8080 2>"$WORKSPACE/tunnel/logs/backend.log" &
BACKEND_PID=$!
echo "  PID: $BACKEND_PID — đang chờ URL..."

BACKEND_URL=""
for i in $(seq 1 25); do
  sleep 2
  BACKEND_URL=$(grep -oE 'https://[a-zA-Z0-9-]+\.trycloudflare\.com' "$WORKSPACE/tunnel/logs/backend.log" 2>/dev/null | head -1)
  [ -n "$BACKEND_URL" ] && break
  printf "  .";
done
echo ""

if [ -z "$BACKEND_URL" ]; then
  echo "❌ Lỗi: Không lấy được URL backend."
  echo "   Kiểm tra log: tunnel/logs/backend.log"
  kill $BACKEND_PID 2>/dev/null
  exit 1
fi

echo "  ✅ Backend: $BACKEND_URL"

# ─── Bước 2: Ghi env cho client và admin ────────
echo ""
echo "▶ [2/3] Cập nhật NEXT_PUBLIC_API_URL..."

printf "NEXT_PUBLIC_API_URL=%s/api\n" "$BACKEND_URL" > "$WORKSPACE/client/.env.local"
printf "NEXT_PUBLIC_API_URL=%s/api\n" "$BACKEND_URL" > "$WORKSPACE/admin/.env.local"
echo "  ✅ client/.env.local và admin/.env.local đã cập nhật"

echo ""
echo "  ⚠️  Cần RESTART client & admin dev server để env có hiệu lực."
echo "      Nhấn Ctrl+C ở terminal đang chạy client/admin,"
echo "      rồi chạy lại npm run dev, rồi quay lại đây..."
echo ""
read -p "  → Nhấn [Enter] sau khi đã restart xong client và admin..."

# ─── Bước 3: Start client + admin tunnels ───────
echo ""
echo "▶ [3/3] Khởi động client (3000) và admin (3001)..."
cloudflared tunnel --url http://localhost:3000 2>"$WORKSPACE/tunnel/logs/client.log" &
CLIENT_PID=$!
cloudflared tunnel --url http://localhost:3001 2>"$WORKSPACE/tunnel/logs/admin.log" &
ADMIN_PID=$!

CLIENT_URL=""; ADMIN_URL=""
for i in $(seq 1 25); do
  sleep 2
  [ -z "$CLIENT_URL" ] && CLIENT_URL=$(grep -oE 'https://[a-zA-Z0-9-]+\.trycloudflare\.com' "$WORKSPACE/tunnel/logs/client.log" 2>/dev/null | head -1)
  [ -z "$ADMIN_URL"  ] && ADMIN_URL=$(grep -oE 'https://[a-zA-Z0-9-]+\.trycloudflare\.com' "$WORKSPACE/tunnel/logs/admin.log" 2>/dev/null | head -1)
  [ -n "$CLIENT_URL" ] && [ -n "$ADMIN_URL" ] && break
  printf "."
done
echo ""

# ─── Kết quả ────────────────────────────────────
echo ""
echo "╔══════════════════════════════════════════╗"
echo "║  🚀 TUNNELS ĐÃ SẴN SÀNG                 ║"
echo "╠══════════════════════════════════════════╣"
[ -n "$CLIENT_URL" ] && printf "║  🛍️  Client  %-29s║\n" "$CLIENT_URL" || echo "║  🛍️  Client  ❌ không lấy được URL         ║"
[ -n "$ADMIN_URL"  ] && printf "║  🔧 Admin   %-29s║\n" "$ADMIN_URL"  || echo "║  🔧 Admin   ❌ không lấy được URL          ║"
printf "║  🔌 Backend %-29s║\n" "$BACKEND_URL"
echo "╚══════════════════════════════════════════╝"
echo ""
echo "  [Ctrl+C để dừng tất cả tunnels]"
echo ""

# Lưu URLs ra file
cat > "$WORKSPACE/tunnel/active-urls.txt" << EOF
Backend:  $BACKEND_URL
Client:   ${CLIENT_URL:-"error"}
Admin:    ${ADMIN_URL:-"error"}
Time:     $(date '+%Y-%m-%d %H:%M:%S')
EOF

# Cleanup khi Ctrl+C
cleanup() {
  echo -e "\nĐang dừng tunnels (PIDs: $BACKEND_PID $CLIENT_PID $ADMIN_PID)..."
  kill $BACKEND_PID $CLIENT_PID $ADMIN_PID 2>/dev/null
  rm -f "$WORKSPACE/client/.env.local" "$WORKSPACE/admin/.env.local"
  exit 0
}
trap cleanup INT TERM

wait
