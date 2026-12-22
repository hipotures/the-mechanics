.PHONY: install install-local uninstall

SKILL_HOME ?= $(HOME)
SKILL_LOCATIONS := .agents .claude .gemini/config

install:
	git pull --ff-only
	$(MAKE) install-local

install-local:
	@set -e; for location in $(SKILL_LOCATIONS); do \
		destination="$(SKILL_HOME)/$$location/skills/the-mechanics"; \
		rm -rf -- "$$destination"; \
		mkdir -p "$$destination"; \
		cp -R skills/the-mechanics/. "$$destination/"; \
		cp DESIGN.md docs/distribution.md "$$destination/references/"; \
		echo "Installed $$destination"; \
	done

uninstall:
	@set -e; for location in $(SKILL_LOCATIONS); do \
		destination="$(SKILL_HOME)/$$location/skills/the-mechanics"; \
		rm -rf -- "$$destination"; \
		echo "Removed $$destination"; \
	done
