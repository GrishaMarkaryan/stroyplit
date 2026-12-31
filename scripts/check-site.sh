#!/usr/bin/env bash
# Проверяет сайт после выкладки: npm run check-site
# Другой адрес: npm run check-site -- http://localhost:8080
set -uo pipefail

SITE=https://stroyplit24.ru
BASE=${1:-$SITE}
BASE=${BASE%/}
cd "$(dirname "$0")/.." || exit 1
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
errors=0

ok() { echo "  ок      $1"; }
fail() { echo "  ОШИБКА  $1"; errors=$((errors + 1)); }
get() { curl -sS --max-time 20 --retry 2 "$@"; }
code() { get -o /dev/null -w '%{http_code}' "$1"; }

echo "Проверяю $BASE"

echo "Страницы из sitemap.xml"
get "$BASE/sitemap.xml" | grep -o '<loc>[^<]*' | sed "s|<loc>$SITE||" > "$TMP/pages"
count=$(wc -l < "$TMP/pages")
[ "$count" -gt 0 ] && ok "страниц: $count" || fail "sitemap.xml не открылся или пуст"

: > "$TMP/sums"
while read -r page; do
  status=$(get -o "$TMP/page" -w '%{http_code}' "$BASE$page")
  if [ "$status" != 200 ]; then fail "$page: код $status"; continue; fi
  echo "$(md5sum < "$TMP/page" | cut -d' ' -f1) $page" >> "$TMP/sums"
  grep -qF "<link rel=\"canonical\" href=\"$SITE$page\"" "$TMP/page" || fail "$page: неверный canonical"
  [ "$(grep -o '<h1' "$TMP/page" | wc -l)" = 1 ] || fail "$page: заголовок h1 должен быть один"
  grep -oE '/_next/static/[^"\\ ]+\.(js|css|woff2)' "$TMP/page" >> "$TMP/files"
  grep -oE '/img/[^"\\ ]+\.webp' "$TMP/page" >> "$TMP/files"
done < "$TMP/pages"

same=$(sort "$TMP/sums" | awk '$1 == prev { print prevPage " = " $2 } { prev = $1; prevPage = $2 }')
[ -z "$same" ] && ok "все страницы разные" || fail "одинаковые страницы: $same"

echo "Статьи и товары из проекта есть на сайте"
missing=0
for file in content/stati/*.md; do
  grep -qE '^draft: *true' "$file" && continue
  page="/stati/$(basename "$file" .md)/"
  grep -qxF "$page" "$TMP/pages" || { fail "нет $page: последние изменения не выложены?"; missing=1; }
done
for slug in $(grep -oE "^ +slug: '[^']+'" app/_data/products.ts | cut -d"'" -f2); do
  grep -qE "^/$slug/$" "$TMP/pages" || grep -qE "id=\"$slug\"" <(get "$BASE/katalog/") || { fail "нет товара $slug"; missing=1; }
done
[ "$missing" = 0 ] && ok "всё на месте"

echo "Скрипты, стили и фото"
bad=0
while read -r file; do
  status=$(code "$BASE$file")
  [ "$status" = 200 ] || { fail "$file: код $status"; bad=1; }
done < <(sort -u "$TMP/files")
[ "$bad" = 0 ] && ok "файлов: $(sort -u "$TMP/files" | wc -l)"

echo "Старые адреса"
bad=0
while read -r file; do
  page=${file#public}; page=${page%index.html}
  target=$(grep -o 'url=[^"]*' "$file" | cut -d= -f2)
  get "$BASE$page" | grep -qF "url=$target\"" || { fail "$page не ведёт на $target"; bad=1; }
  status=$(code "$BASE${target%%#*}")
  [ "$status" = 200 ] || { fail "$page ведёт на $target: код $status"; bad=1; }
done < <(find public -name index.html)
[ "$bad" = 0 ] && ok "все перенаправления работают"

echo "Настройки хостинга"
status=$(code "$BASE/net-takoy-stranicy/")
[ "$status" = 404 ] && ok "неизвестный адрес отдаёт 404" \
  || fail "неизвестный адрес отдаёт $status вместо 404: выключите SPA Fallback в Timeweb"
encoding=$(get -o /dev/null -D - -H 'Accept-Encoding: gzip, zstd, br' "$BASE/" | grep -i '^content-encoding')
[ -z "$encoding" ] && ok "сжатие выключено" \
  || fail "включено сжатие: при обновлении страниц виден нечитаемый текст, выключите gzip и zstd в Timeweb"
if [ "$BASE" = "$SITE" ]; then
  target=$(get -o /dev/null -w '%{redirect_url}' "${SITE/:\/\//://www.}/katalog/")
  [ "$target" = "$SITE/katalog/" ] && ok "www ведёт на адрес без www" || fail "www не перенаправляет: «$target»"
fi

echo
if [ "$errors" -gt 0 ]; then echo "Найдено ошибок: $errors"; exit 1; fi
echo "Всё в порядке"
