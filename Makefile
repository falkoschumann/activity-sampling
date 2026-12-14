export ASAR ?= true
export MAC_SIGN ?= false

# JavaScript configuration
JS := bun
PM := bun
RUN := bunx

# SBOM configuration
SBOM_DIR ?= sbom
SBOM_NAME ?= $(shell bun -p "require('./package.json').name")
SBOM_VERSION ?= $(shell git describe --tags --always --dirty 2>/dev/null || echo dev)

# PlantUML configuration
PLANTUML_FILES := $(wildcard docs/images/*.puml)
DIAGRAM_FILES := $(subst .puml,.png,$(PLANTUML_FILES))

# Make configuration
SHELL := /bin/bash

DEPENDENCY_UPDATER := dependabot[bot]

all: dist check doc

clean:
	rm -rf coverage out testdata
	rm -rf node_modules/.cache

distclean: clean
	rm -rf dist $(SBOM_DIR)
	rm -rf node_modules

dist: build
	$(PM) run build:electron
#	$(PM) run build:mac
#	$(PM) run build:win
#	$(PM) run build:linux

start: prepare
	$(PM) run start

dev: prepare
	$(PM) run dev

doc: $(DIAGRAM_FILES)

sbom: prepare
	syft version
	mkdir -p $(SBOM_DIR)
	syft dir:. \
		--source-name "$(SBOM_NAME)" \
		--source-version "$(SBOM_VERSION)" \
		--output cyclonedx-json=$(SBOM_DIR)/sbom.cdx.json \
		--output spdx-json=$(SBOM_DIR)/sbom.spdx.json \
		--output text=$(SBOM_DIR)/sbom.txt

vulnerabilities: sbom
	grype version
	grype $(SBOM_DIR)/sbom.spdx.json
	grype $(SBOM_DIR)/sbom.spdx.json --output json > $(SBOM_DIR)/vulnerabilities.json

licenses: sbom
	grant version
	grant list $(SBOM_DIR)/sbom.spdx.json
	grant list $(SBOM_DIR)/sbom.spdx.json --output json > $(SBOM_DIR)/licenses.json

esdm-visualizer:
	docker run --rm --publish 4000:3000 --volume .:/data impierce/esdm-visualizer

check: coverage
	$(PM) run lint
# TODO integrate sheriff into linting
	$(RUN) sheriff verify
	$(PM) run check-types
	$(PM) run format
	esdm lint

fix: prepare
	$(PM) run lint:fix
	$(PM) run format:fix

test: prepare
	$(PM) run test

coverage: prepare
	$(PM) run test:coverage

watch: prepare
	$(PM) run test:watch

e2e: build
	$(PM) run test:e2e

e2e-coverage: build
	$(PM) run test:e2e:coverage

build-docker:
	docker compose run --rm build

build: prepare
	$(PM) run build

prepare: version
ifdef CI
ifeq ($(findstring $(DEPENDENCY_UPDATER), $(GITHUB_ACTOR)), $(DEPENDENCY_UPDATER))
	@echo "dependency updater detected, run $(PM) install"
	$(PM) install
else
	@echo "CI detected, run $(PM) ci"
	$(PM) ci
endif
else
	$(PM) install
endif

version:
	@echo "Using runtime $(JS) version $(shell $(JS) --version)"
	@echo "Using package manager $(PM) version $(shell $(PM) --version)"
	@echo "Using package runner $(RUN) version $(shell $(RUN) --version)"

# Do not generate diagrams in CI environment, because changes to the diagrams
# would not be committed
$(DIAGRAM_FILES): %.png: %.puml
ifndef CI
	plantuml $^
endif

.PHONY: \
	all clean distclean dist \
	start dev doc sbom vulnerabilities licenses esdm-visualizer \
	check fix \
	test coverage watch e2e e2e-coverage \
	build-docker build prepare version
