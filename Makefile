install:
	pnpm install

build:
	pnpm run build

publish:
	npm publish --access public

unpublish:
	@test -n "$(VERSION)" || (echo "Usage: make unpublish VERSION=x.y.z" && exit 1)
	npm unpublish @pgstack-io/supabase-js@$(VERSION) --force

test:
	pnpm run test
