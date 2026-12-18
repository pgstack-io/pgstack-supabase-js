.PHONY: install build publish deprecate unpublish test

install:
	pnpm install

build:
	pnpm run build

publish: build
	npm publish --access public

deprecate:
	npm deprecate "@bemi-db/supabase-js" "This package has been renamed to @pgstack-io/supabase-js. Please install @pgstack-io/supabase-js instead."

unpublish:
	@test -n "$(VERSION)" || (echo "Usage: make unpublish VERSION=x.y.z" && exit 1)
	npm unpublish @bemi-db/supabase-js@$(VERSION) --force

test:
	pnpm run test
