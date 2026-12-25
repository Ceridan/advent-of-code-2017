##############################################################################
# Set up
##############################################################################
.PHONY: install
install: deps direnv

.PHONY: deps
deps: # Install dependencies
	npm install

.PHONY: direnv
direnv: # Set environment variables
	direnv allow .

##############################################################################
# Development
##############################################################################
# Default to the current day
day ?= $(shell date +%d)

.PHONY: format
format: # Format code
	@npx prettier --write "src/**/*.js"

.PHONY: lint
lint: # Static code analysis
	@npx eslint src

.PHONY: fix
fix: # Auto-fix lint issues
	@npx eslint --fix src

.PHONY: run
run: # Run day XX
	@node src/$(day)/day$(day).js

.PHONY: test
test: # Run tests in day XX
	@node --test src/$(day)/day$(day).test.js

.PHONY: testall
testall: # Run all tests
	@node --test "src/**/*.test.js"

.PHONY: gen
gen: # Generate next day
	@node src/gen.js $(day)
